<?php
namespace App\Service;

use Doctrine\ORM\EntityManagerInterface;
use PhpOffice\PhpSpreadsheet\IOFactory;
use App\Entity\Group\MusicGroup;
use App\Entity\ConcertHall;
use App\Entity\Concert;

class ExcelImportService
{
    public function __construct(private EntityManagerInterface $em)
    {
    }

    public function import(string $path): void
    {
        $sheet = IOFactory::load($path)->getActiveSheet();

        foreach ($sheet->toArray(null, true, true, true) as $i => $row) {
            if ($i === 1){
                continue;
            }
            $group = (new MusicGroup())
                ->setName($row['A'])
                ->setCountry($row['B'])
                ->setCity($row['C'])
                ->setStartYear((int) $row['D'])
                ->setEndYear($row['E'] ? (int) $row['E'] : null)
                ->setFounders($row['F'] ?: null)
                ->setMembersCount($row['G'] ? (int) $row['G'] : null)
                ->setGenre($row['H'] ?: null)
                ->setDescription($row['I']);

            $hall = (new ConcertHall())
                ->setName($row['C'])
                ->setDisponibility($row['D'])
                ->setCapacity((int) $row['E']);

            $concert = (new Concert())
                ->setDate(new \DateTime($row['F']))
                ->setGroup($group)
                ->setHall($hall);

            $this->em->persist($group);
            $this->em->persist($hall);
            $this->em->persist($concert);
        }

        $this->em->flush();
    }
}