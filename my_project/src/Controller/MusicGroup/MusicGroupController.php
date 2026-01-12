<?php

namespace App\Controller\MusicGroup;

use App\Entity\Group\MusicGroup;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/music-groups')]
class MusicGroupController extends AbstractController
{
    #[Route('', methods: ['GET'])]
    public function index(EntityManagerInterface $em): JsonResponse
    {
        $groups = $em->getRepository(MusicGroup::class)->findAll();

        return $this->json($groups, JsonResponse::HTTP_OK);
    }

    #[Route('/{id}', methods: ['GET'])]
    public function show(MusicGroup $group): JsonResponse
    {
        return $this->json($group, JsonResponse::HTTP_OK);
    }
}
