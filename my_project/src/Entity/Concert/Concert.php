<?php

namespace App\Entity\Concert;

use App\Entity\Group\MusicGroup;
use App\Entity\ConcertHall\ConcertHall;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
class Concert
{
    #[ORM\Id, ORM\GeneratedValue, ORM\Column]
    private ?int $id = null;

    #[ORM\Column(type: 'string', length: 255)]
    private ?string $title = null;

    #[ORM\Column(type: 'datetime')]
    private ?\DateTimeInterface $date = null;

    // Many-to-many relationship with MusicGroup
    #[ORM\ManyToMany(targetEntity: MusicGroup::class)]
    #[ORM\JoinTable(name: 'concert_music_group')]  // Join table for the many-to-many relationship
    private iterable $groups;

    #[ORM\ManyToOne(targetEntity: ConcertHall::class)]
    #[ORM\JoinColumn(nullable: false)]
    private ?ConcertHall $hall = null;

    #[ORM\Column(type: 'time')]
    private ?\DateTimeInterface $startTime = null;

    #[ORM\Column(type: 'time')]
    private ?\DateTimeInterface $endTime = null;

    #[ORM\Column(type: 'string', length: 255)]
    private ?string $salle = null;

    public function __construct()
    {
        $this->groups = new \Doctrine\Common\Collections\ArrayCollection(); // Initialize the groups collection
    }

    // Getters and setters

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getTitle(): ?string
    {
        return $this->title;
    }

    public function setTitle(string $title): self
    {
        $this->title = $title;
        return $this;
    }

    public function getDate(): ?\DateTimeInterface
    {
        return $this->date;
    }

    public function setDate(\DateTimeInterface $date): self
    {
        $this->date = $date;
        return $this;
    }

    public function getGroups(): iterable
    {
        return $this->groups;
    }

    public function setGroups(iterable $groups): self
    {
        $this->groups = $groups;
        return $this;
    }

    public function addGroup(MusicGroup $group): self
    {
        if (!$this->groups->contains($group)) {
            $this->groups[] = $group;
        }

        return $this;
    }

    public function removeGroup(MusicGroup $group): self
    {
        $this->groups->removeElement($group);
        return $this;
    }

    public function getHall(): ?ConcertHall
    {
        return $this->hall;
    }

    public function setHall(ConcertHall $hall): self
    {
        $this->hall = $hall;
        return $this;
    }

    public function getStartTime(): ?\DateTimeInterface
    {
        return $this->startTime;
    }

    public function setStartTime(\DateTimeInterface $startTime): self
    {
        $this->startTime = $startTime;
        return $this;
    }

    public function getEndTime(): ?\DateTimeInterface
    {
        return $this->endTime;
    }

    public function setEndTime(\DateTimeInterface $endTime): self
    {
        $this->endTime = $endTime;
        return $this;
    }

    public function getSalle(): ?string
    {
        return $this->salle;
    }

    public function setSalle(string $salle): self
    {
        $this->salle = $salle;
        return $this;
    }
}
