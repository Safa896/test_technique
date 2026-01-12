<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20260112080005 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE concert_music_group (concert_id INT NOT NULL, music_group_id INT NOT NULL, INDEX IDX_EFAFE2183C97B2E (concert_id), INDEX IDX_EFAFE2139478561 (music_group_id), PRIMARY KEY(concert_id, music_group_id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`');
        $this->addSql('ALTER TABLE concert_music_group ADD CONSTRAINT FK_EFAFE2183C97B2E FOREIGN KEY (concert_id) REFERENCES concert (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE concert_music_group ADD CONSTRAINT FK_EFAFE2139478561 FOREIGN KEY (music_group_id) REFERENCES music_group (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE concert DROP INDEX UNIQ_D57C02D252AFCFD6, ADD INDEX IDX_D57C02D252AFCFD6 (hall_id)');
        $this->addSql('ALTER TABLE concert DROP FOREIGN KEY FK_D57C02D2FE54D947');
        $this->addSql('DROP INDEX IDX_D57C02D2FE54D947 ON concert');
        $this->addSql('ALTER TABLE concert DROP group_id');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE concert_music_group DROP FOREIGN KEY FK_EFAFE2183C97B2E');
        $this->addSql('ALTER TABLE concert_music_group DROP FOREIGN KEY FK_EFAFE2139478561');
        $this->addSql('DROP TABLE concert_music_group');
        $this->addSql('ALTER TABLE concert DROP INDEX IDX_D57C02D252AFCFD6, ADD UNIQUE INDEX UNIQ_D57C02D252AFCFD6 (hall_id)');
        $this->addSql('ALTER TABLE concert ADD group_id INT NOT NULL');
        $this->addSql('ALTER TABLE concert ADD CONSTRAINT FK_D57C02D2FE54D947 FOREIGN KEY (group_id) REFERENCES music_group (id) ON UPDATE NO ACTION ON DELETE NO ACTION');
        $this->addSql('CREATE INDEX IDX_D57C02D2FE54D947 ON concert (group_id)');
    }
}
