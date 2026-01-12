<?php

namespace App\Controller\ImportExcel;

use App\Entity\Group\MusicGroup;
use Doctrine\ORM\EntityManagerInterface;
use PhpOffice\PhpSpreadsheet\IOFactory;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;

#[Route('/api/import')]
class ImportExcelController extends AbstractController
{
    #[Route('', methods: ['POST'])]

   public function importExcel(Request $request, EntityManagerInterface $em): Response
    {
        // Vérifie que la requête est bien une requête POST
        if ($request->isMethod('POST')) {
            /** @var UploadedFile $file */
            $file = $request->files->get('excel_file');

            // Vérifie si un fichier a bien été sélectionné et si c'est un fichier Excel valide
            if ($file && in_array($file->getClientOriginalExtension(), ['xlsx', 'xls'])) {
                try {
                    // Charge le fichier Excel
                    $spreadsheet = IOFactory::load($file->getPathname());
                    $sheet = $spreadsheet->getActiveSheet();
                    $rows = $sheet->toArray();

                    // Ignore la première ligne (les en-têtes)
                    foreach ($rows as $index => $row) {
                        if ($index === 0) {
                            continue; // Ignore la première ligne
                        }

                        // Crée une nouvelle instance de l'entité MusicGroup pour chaque ligne
                        $musicGroup = new MusicGroup();
                        $musicGroup->setName($row[0]) // Nom du groupe
                            ->setCountry($row[1]) // Pays
                            ->setCity($row[2]) // Ville
                            ->setStartYear((int)$row[3]) // Année de début
                            ->setEndYear($row[4] ? (int)$row[4] : null) // Année de séparation (peut être null)
                            ->setFounders($row[5]) // Fondateurs
                            ->setMembersCount($row[6] ? (int)$row[6] : null) // Nombre de membres (peut être null)
                            ->setGenre($row[7] ?: null) // Genre musical (peut être null)
                            ->setDescription($row[8]); // Description du groupe

                        // Persiste chaque groupe dans la base de données
                        $em->persist($musicGroup);
                    }

                    // Enregistre toutes les données dans la base de données
                    $em->flush();

                    // Ajoute un message de succès
                    $this->addFlash('success', 'Données importées avec succès!');
                    return new Response('Données importées avec succès!', Response::HTTP_OK);
                } catch (\Exception $e) {
                    // Si une erreur survient lors du traitement du fichier
                    $this->addFlash('error', 'Erreur lors de l\'importation du fichier : ' . $e->getMessage());
                    return new Response('Erreur lors de l\'importation du fichier', Response::HTTP_INTERNAL_SERVER_ERROR);
                }
            } else {
                // Si le fichier n'est pas valide ou absent
                $this->addFlash('error', 'Veuillez télécharger un fichier Excel valide.');
                return new Response('Veuillez télécharger un fichier Excel valide.', Response::HTTP_BAD_REQUEST);
            }
        }

        // Si la méthode n'est pas POST, renvoie une erreur
        return new Response('Méthode invalide, seule la méthode POST est autorisée.', Response::HTTP_METHOD_NOT_ALLOWED);
    }

}