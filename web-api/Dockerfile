FROM httpd:2.4

COPY . /usr/local/apache2/htdocs/


# Remove página default

RUN rm -rf /usr/local/apache2/htdocs/*
 
# Copia seu frontend

#COPY index.html /usr/local/apache2/htdocs/
 
# (Opcional) Copiar config custom

# COPY httpd.conf /usr/local/apache2/conf/httpd.conf
 
EXPOSE 80
 