# Use the official PHP image with Apache
FROM php:8.1-apache

# Install necessary PHP extensions (for Symfony and MySQL)
RUN docker-php-ext-install pdo pdo_mysql

# Enable mod_rewrite (necessary for Symfony)
RUN a2enmod rewrite

# Set the document root to Symfony's public directory
ENV APACHE_DOCUMENT_ROOT /var/www/html/public

# Copy the application code to the container
COPY . /var/www/html/

# Expose port 80 (Apache)
EXPOSE 80

# Set the working directory
WORKDIR /var/www/html

# Install Composer (Symfony’s dependency manager)
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

# Install Symfony's dependencies via Composer
RUN composer install --no-dev --optimize-autoloader
