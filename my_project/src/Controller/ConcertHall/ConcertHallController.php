<?php

namespace App\Controller\ConcertHall;

use App\Entity\ConcertHall\ConcertHall;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Serializer\SerializerInterface;

#[Route('/api/halls')]
class ConcertHallController extends AbstractController
{
  #[Route('', methods: ['GET'])]
    public function index(EntityManagerInterface $em, SerializerInterface $serializer): JsonResponse
    {
        $concertHalls = $em->getRepository(ConcertHall::class)->findAll();

        // Sérialisation manuelle avec le sérialiseur et les groupes
        $jsonContent = $serializer->serialize($concertHalls, 'json', ['groups' => 'concert_hall']);

        return new JsonResponse($jsonContent, 200, [], true);
    }

    #[Route('', methods: ['POST'])]
    public function create(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $hall = (new ConcertHall())
            ->setName($data['name'])
            ->setCapacity($data['capacity'])
            ->setDisponibility($data['disponibility'] ?? true);

        $em->persist($hall);
        $em->flush();

        return $this->json($hall, 201);
    }

    #[Route('/{id}', methods: ['GET'])]
    public function show(ConcertHall $hall): JsonResponse
    {
        return $this->json($hall);
    }

    #[Route('/{id}', methods: ['PUT'])]
    public function update(
        ConcertHall $hall,
        Request $request,
        EntityManagerInterface $em
    ): JsonResponse {
        $data = json_decode($request->getContent(), true);

        $hall->setName($data['name']);
        $hall->setCapacity($data['capacity']);
        $hall->setDisponibility($data['disponibility']);

        $em->flush();

        return $this->json($hall);
    }

    #[Route('/{id}', methods: ['DELETE'])]
    public function delete(
        ConcertHall $hall,
        EntityManagerInterface $em
    ): JsonResponse {
        $em->remove($hall);
        $em->flush();

        return $this->json(null, 204);
    }
}
