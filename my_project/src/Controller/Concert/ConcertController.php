<?php

namespace App\Controller\Concert;

use App\Entity\Concert\Concert;
use App\Entity\Group\MusicGroup;
use App\Entity\ConcertHall\ConcertHall;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Serializer\SerializerInterface;

#[Route('/api/concerts')]
class ConcertController extends AbstractController
{

    #[Route('/hall/{id}', methods: ['GET'])]

    public function listByHall(int $id, EntityManagerInterface $em, SerializerInterface $serializer): JsonResponse
    {
        // Récupérer les concerts associés à l'ID de la salle
        $concerts = $em->getRepository(Concert::class)->findBy(['hall' => $id]);
        // Si aucun concert n'est trouvé, on retourne une erreur 404
        if (empty($concerts)) {
            return new JsonResponse(['error' => 'No concerts found for this hall'], 404);
        }

        
        // Retourner les concerts sérialisés sous forme de JSON
        return $this->json($concerts, JsonResponse::HTTP_OK);
    }
 #[Route('', methods: ['POST'])]
public function create(Request $request, EntityManagerInterface $em): JsonResponse
{
    $data = json_decode($request->getContent(), true);

    // Validation de la salle
    $hall = $em->getRepository(ConcertHall::class)->find($data['hallId']);
    if (!$hall) {
        return $this->json(['error' => 'Hall not found'], 404);
    }

    // Vérifier si un concert existe déjà pour cette salle et cette date
    $existingConcert = $em->getRepository(Concert::class)->findOneBy([
        'hall' => $hall,
        'date' => new \DateTime($data['programmedDate'])
    ]);

    if ($existingConcert) {
        return $this->json(['error' => 'A concert already exists for this hall at the same date'], 409);
    }

    // Créer un nouveau concert
    $concert = new Concert();
    $concert->setTitle($data['title'])
        ->setDate(new \DateTime($data['programmedDate']))
        ->setStartTime(new \DateTime($data['startTime']))
        ->setEndTime(new \DateTime($data['endTime']))
        ->setSalle($data['salle'])
        ->setHall($hall);

    // Ajouter les groupes au concert
    foreach ($data['groupId'] as $groupId) {
        $group = $em->getRepository(MusicGroup::class)->find($groupId);
        if (!$group) {
            return $this->json(['error' => 'Group not found for ID ' . $groupId], 404);
        }
        $concert->addGroup($group); // Ajouter chaque groupe au concert
    }

    // Persister et enregistrer le concert
    $em->persist($concert);
    $em->flush();

    return $this->json($concert, 201);
}






}