# Drupal customisations for https://xyonline.net #

This is the source code for the Drupal 10 version of xyonline.net

It mainly defines the
[custom xyonline theme](./drupal-sites/xyonline.net/themes/xyonline/).

I developed this theme in 2009 for Drupal 6, and updated it in 2018 for Drupal
8. It could be updated to use modern CSS features like grid layout. Spacing
could be improved and line lengths for articles could be limited to make them
more readable.

All version numbers below are current as of 6 December 2026

## Additional modules and theme ##

The site requires the following Drupal contributed software:

  - Modules:
      ```
      addtoany         2.0.5
      easy_breadcrumb  2.0.6 (see note)
      google_analytics 4.0.2
      honeypot         2.1.3
      pathauto         8.x-1.12
      redirect         8.x-1.9
      token            8.x-1.14
      ```

  - Theme:
      ```
      classy           1.0.2
      ```

It also uses the deprecated Drupal 10 ``book`` module. Used for
https://xyonline.net/books/bibliography See https://www.drupal.org/project/book)

Note:
- I patched ``easy_breadcrumb`` 2.0.6 with
            ``./easy_breadcrumb-2.0.6.patch``
  See https://www.drupal.org/project/easy_breadcrumb/issues/3415146#comment-15415602
  This will hopefully not be necessary with 2.0.7 and later versions.

## Hosting ##

The site is currently (Dec 2026) hosted on a Dreamhost shared hosting plan. PHP
runs as the user ``xydrupal``, while all the code is owned by the user
``xyonline``. This is an unconventional installation, but means that the code is
not writable by the user that runs it, and that's obviously a good thing.
``ssh`` login access is available, and in conjunction with ``rsync``, has been
my primary means of managing the Drupal software installation. See
``~/README.txt`` on ``xyonline.net`` for more details

I have an offsite master installation that lives on a development system.
Updates are performed on that system, tested, and then ``rsync``ed into place on
the production system. This method predates the modern method of managing the
Drupal installation with ``composer``, and should probably be modernised. It
would be nice to maintain the split between the runtime user and the code owner
if possible.

For migration to another host, the Drupal configuration should be exported from
the production site currently on xyonline.net. Use
https://xyonline.net/admin/config/development/configuration/full/export

### System dependencies ###

- Web server: Apache
- Database: mysql

Production:
- PHP 8.3.37
- mysql  8.4.11-0ubuntu0.26.04.1
- Apache/2.4.58 (Ubuntu)
- Drupal: 10.6.22

Development:
- PHP 8.3.6 (cli) (built: Nov 18 2026 23:42:07) (NTS)
- mysql  Ver 8.0.46-0ubuntu0.24.04.5 for Linux on x86_64 ((Ubuntu))
- Apache/2.4.58 (Ubuntu)
- Drupal: 10.6.22

## Backups ##

According to
https://www.dreamhost.com/news/announcements/new-hosting-plans-launch-growth-scale/
, Dreamhost runs automated daily backups for every plan. Site owners can also
backup sites at any time. See
- https://help.dreamhost.com/hc/en-us/articles/215089918-Back-up-an-account-in-the-panel
- https://help.dreamhost.com/hc/en-us/articles/214878798-Hosting-plan-FAQs

I also backup the Drupal installation to a ``*.tar.gz`` file and the database to
a ``*.sql.gz`` on the production system before each software update, and those
backup files typically stay there until they are overwritten at the next
software update.

## History ##

The Drupal 10 version was migrated from the Drupal 9 version in 2024.

The site was migrated from Druapl 8 to Drupal 9 in January 2022.

The Drupal 8 version lasted from February 2018 to January 2022.

The Drupal 6 version of the site lasted from 2009 to February
2018. The Drupal 6 data was migrated using drush, the Drupal migrate and
migrate_plus modules, and a custom  ``migrate_d6_image_custom module``. After
migration, the file_managed.filename entries had to be fixed with the following
SQl query:

      update file_managed set filename = substring_index(uri, '/', -1)
      where filename = '_original';

After migration, the migration modules were uninstalled. This also
removed the migration configurations, but these were saved in
./config/ first.

---
David Houlder<br>
david@davidhoulder.com<br>
https://davidhoulder.com