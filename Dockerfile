FROM ubuntu:22.04

ENV DEBIAN_FRONTEND=noninteractive
ENV TZ=UTC

RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime && echo $TZ > /etc/timezone

# Instalar Apache, PHP 8.2 y extensiones comunes
RUN apt-get update && apt-get install -y \
    apache2 \
    software-properties-common \
    && add-apt-repository ppa:ondrej/php -y \
    && apt-get update \
    && apt-get install -y \
        php8.2 \
        libapache2-mod-php8.2 \
        php8.2-cli \
        php8.2-common \
        php8.2-mysql \
        php8.2-mbstring \
        php8.2-xml \
        php8.2-bcmath \
        php8.2-zip \
        php8.2-gd \
        php8.2-curl \
        php8.2-intl \
        php8.2-pgsql \
        php8.2-sqlite3 \
        php8.2-redis \
        php8.2-memcached \
        php8.2-pcov \
        php8.2-mbstring \
        php8.2-tokenizer \
        unzip \
        zip \
        curl \
        nano \
        git \
        npm \
        nodejs \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Instalar Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Habilitar mod_rewrite de Apache
RUN a2enmod rewrite

# Configurar Apache para Laravel
ENV APACHE_DOCUMENT_ROOT /var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf
RUN sed -ri -e 's!/var/www/!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf

# Copiar configuración personalizada de PHP (opcional)
COPY ./php/php.ini /etc/php/8.2/apache2/conf.d/99-custom.ini

# Crear usuario no root (opcional, pero buena práctica)
RUN useradd -m -u 1000 laravel && \
    chown -R laravel:laravel /var/www/html

WORKDIR /var/www/html

EXPOSE 80

CMD ["apache2ctl", "-D", "FOREGROUND"]
