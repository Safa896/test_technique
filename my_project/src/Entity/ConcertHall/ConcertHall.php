<?php
namespace App\Entity\ConcertHall;

use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Serializer\Annotation\Groups;

#[ORM\Entity]
class ConcertHall
{
    #[ORM\Id, ORM\GeneratedValue, ORM\Column]
    #[Groups(['concert_hall'])]
    private ?int $id = null;

    #[ORM\Column(length: 255)]
    #[Groups(['concert_hall'])]
    private string $name;

    #[ORM\Column(type: 'boolean')]
    #[Groups(['concert_hall'])]
    private bool $disponibility;

    #[ORM\Column]
    #[Groups(['concert_hall'])]
    private int $capacity;

    public function getId(): ?int { return $this->id; }
    public function getName(): string { return $this->name; }
    public function setName(string $name): self { $this->name = $name; return $this; }
    public function getDisponibility(): bool { return $this->disponibility; }
    public function setDisponibility(bool $disponibility): self { $this->disponibility = $disponibility; return $this; }
    public function getCapacity(): int { return $this->capacity; }
    public function setCapacity(int $capacity): self { $this->capacity = $capacity; return $this; }
}
