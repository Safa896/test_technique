<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20260111205724 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE concert DROP FOREIGN KEY FK_D57C02D252AFCFD6');
        $this->addSql('ALTER TABLE concert DROP FOREIGN KEY FK_D57C02D2FE54D947');
        $this->addSql('DROP TABLE concert');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE concert (id INT AUTO_INCREMENT NOT NULL, date DATETIME NOT NULL, group_id INT NOT NULL, hall_id INT NOT NULL, INDEX IDX_D57C02D2FE54D947 (group_id), UNIQUE INDEX UNIQ_D57C02D252AFCFD6 (hall_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB COMMENT = \'\' ');
        $this->addSql('ALTER TABLE concert ADD CONSTRAINT FK_D57C02D252AFCFD6 FOREIGN KEY (hall_id) REFERENCES concert_hall (id) ON UPDATE NO ACTION ON DELETE NO ACTION');
        $this->addSql('ALTER TABLE concert ADD CONSTRAINT FK_D57C02D2FE54D947 FOREIGN KEY (group_id) REFERENCES music_group (id) ON UPDATE NO ACTION ON DELETE NO ACTION');
    }
}
