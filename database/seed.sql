-- =============================================================================
-- RepareX - Jeu de données de test (Maroc)
-- Étape 6 : Seed Data pour tests et démonstration
-- Mot de passe de démonstration pour tous les comptes : Password123!
-- Hachage BCrypt conforme Spring Security (force 10) :
-- $2a$10$uCb3RH.tzg5oOfHha7mygObQ0kM3eINxc2cU3ap0JE0wh3xRbXZpm
-- =============================================================================

-- =============================================================================
-- 1. Catégories de réparation (Alignées sur l'interface mobile RepareX)
-- =============================================================================
INSERT INTO categories (id, code, name, icon, description, is_active, display_order) VALUES
(1, 'SMARTPHONE', 'Smartphones & Électronique', 'phone-portrait-outline', 'Réparation écrans, batteries, connecteurs, tablettes', true, 1),
(2, 'INFORMATIQUE', 'Informatique & Ordinateurs', 'laptop-outline', 'Dépannage PC, Mac, imprimantes, logiciels et réseaux', true, 2),
(3, 'ELECTROMENAGER', 'Électroménager', 'hardware-chip-outline', 'Lave-linge, réfrigérateurs, micro-ondes, fours', true, 3),
(4, 'PLOMBERIE', 'Plomberie & Sanitaire', 'water-outline', 'Fuites d''eau, robinetterie, chauffe-eau, tuyauterie', true, 4),
(5, 'ELECTRICITE', 'Électricité Générale', 'flash-outline', 'Tableaux électriques, courts-circuits, prises, éclairage', true, 5),
(6, 'CLIMATISATION', 'Climatisation & Chauffage', 'snow-outline', 'Entretien, recharge de gaz, pannes de split et climatiseurs', true, 6),
(7, 'MENUISERIE', 'Menuiserie & Serrurerie', 'construct-outline', 'Serrures, portes, placards, fenêtres, ameublement', true, 7),
(8, 'MECANIQUE', 'Mécanique Auto & Moto', 'car-sport-outline', 'Diagnostic auto, vidange, batterie, dépannage rapide', true, 8),
(9, 'AUTRES', 'Autres Réparations', 'help-circle-outline', 'Petits travaux, peinture, bricolage et réparations diverses', true, 9);

ALTER SEQUENCE categories_id_seq RESTART WITH 10;

-- =============================================================================
-- 2. Utilisateurs (Mots de passe hachés BCrypt pour 'Password123!')
-- =============================================================================
INSERT INTO users (id, email, password_hash, phone, role, status, avatar_url) VALUES
-- Administrateur
(1, 'admin@reparex.ma', '$2a$10$uCb3RH.tzg5oOfHha7mygObQ0kM3eINxc2cU3ap0JE0wh3xRbXZpm', '+212661000001', 'ADMIN', 'ACTIVE', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'),

-- Clients (Particuliers marocains)
(2, 'youssef.alami@gmail.com', '$2a$10$uCb3RH.tzg5oOfHha7mygObQ0kM3eINxc2cU3ap0JE0wh3xRbXZpm', '+212661112233', 'CLIENT', 'ACTIVE', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'),
(3, 'fatima.benjelloun@gmail.com', '$2a$10$uCb3RH.tzg5oOfHha7mygObQ0kM3eINxc2cU3ap0JE0wh3xRbXZpm', '+212662445566', 'CLIENT', 'ACTIVE', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'),
(4, 'karim.tazi@yahoo.fr', '$2a$10$uCb3RH.tzg5oOfHha7mygObQ0kM3eINxc2cU3ap0JE0wh3xRbXZpm', '+212663778899', 'CLIENT', 'ACTIVE', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'),

-- Réparateurs professionnels (Artisans certifiés et vérifiés)
(5, 'hassan.plombier@reparex.ma', '$2a$10$uCb3RH.tzg5oOfHha7mygObQ0kM3eINxc2cU3ap0JE0wh3xRbXZpm', '+212665123456', 'REPAIRER', 'ACTIVE', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'),
(6, 'mehdi.tech@reparex.ma', '$2a$10$uCb3RH.tzg5oOfHha7mygObQ0kM3eINxc2cU3ap0JE0wh3xRbXZpm', '+212666234567', 'REPAIRER', 'ACTIVE', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150'),
(7, 'rachid.clim@reparex.ma', '$2a$10$uCb3RH.tzg5oOfHha7mygObQ0kM3eINxc2cU3ap0JE0wh3xRbXZpm', '+212667345678', 'REPAIRER', 'ACTIVE', 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150'),
(8, 'omar.elec@reparex.ma', '$2a$10$uCb3RH.tzg5oOfHha7mygObQ0kM3eINxc2cU3ap0JE0wh3xRbXZpm', '+212668456789', 'REPAIRER', 'ACTIVE', 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=150');

ALTER SEQUENCE users_id_seq RESTART WITH 9;

-- =============================================================================
-- 3. Profils Clients
-- =============================================================================
INSERT INTO client_profiles (id, user_id, first_name, last_name, city, address, latitude, longitude) VALUES
(1, 2, 'Youssef', 'Alami', 'Casablanca', '24 Boulevard d''Anfa, Maârif', 33.589886, -7.633045),
(2, 3, 'Fatima', 'Benjelloun', 'Rabat', '15 Avenue Mohammed VI, Souissi', 33.971590, -6.849813),
(3, 4, 'Karim', 'Tazi', 'Marrakech', '88 Rue de Yougoslavie, Guéliz', 31.634602, -8.013589);

ALTER SEQUENCE client_profiles_id_seq RESTART WITH 4;

-- =============================================================================
-- 4. Profils Réparateurs Professionnels
-- =============================================================================
INSERT INTO repairer_profiles (id, user_id, full_name, bio, city, address, experience_years, is_available, verified, cin_or_rc_number, rating_average, reviews_count, latitude, longitude) VALUES
(1, 5, 'Hassan El Amrani', 'Artisan plombier qualifié avec plus de 10 ans d''expérience à Casablanca. Dépannage urgent 7j/7, recherche de fuite et installation sanitaire garantie.', 'Casablanca', 'Boulevard Zerktouni, Bourgogne', 10, true, true, 'BK349821', 4.90, 48, 33.593120, -7.638520),
(2, 6, 'Mehdi Benani', 'Technicien certifié en électronique et téléphonie mobile. Réparation d''écrans iPhone, Samsung, cartes mères et micro-soudure de haute précision.', 'Casablanca', 'Derb Ghallef, Rue 4', 7, true, true, 'BE782190', 4.85, 36, 33.578410, -7.625140),
(3, 7, 'Rachid Berrada', 'Spécialiste agréé en climatisation réversible, froid commercial et électroménager lourd. Intervention rapide sur tout Marrakech.', 'Marrakech', 'Zone Industrielle Sidi Ghanem', 12, true, true, 'EE450123', 4.75, 29, 31.662100, -8.038900),
(4, 8, 'Omar Idrissi', 'Électricien du bâtiment et dépanneur informatique. Installation aux normes, tableaux électriques, et maintenance hardware à Rabat.', 'Rabat', 'Avenue Allal Ben Abdellah, Hassan', 8, true, true, 'A671290', 4.95, 52, 34.020882, -6.841650);

ALTER SEQUENCE repairer_profiles_id_seq RESTART WITH 5;

-- =============================================================================
-- 5. Association Réparateurs - Spécialités / Catégories
-- =============================================================================
INSERT INTO repairer_categories (repairer_id, category_id) VALUES
(1, 4), -- Hassan -> Plomberie
(2, 1), -- Mehdi -> Smartphones & Électronique
(2, 2), -- Mehdi -> Informatique
(3, 6), -- Rachid -> Climatisation
(3, 3), -- Rachid -> Électroménager
(4, 5), -- Omar -> Électricité
(4, 2); -- Omar -> Informatique

-- =============================================================================
-- 6. Demandes de Réparation (Repair Requests)
-- =============================================================================
INSERT INTO repair_requests (id, client_id, category_id, title, description, city, address, urgency, status, created_at) VALUES
-- Demande 1 : Fuite d'eau urgente (Casablanca)
(1, 1, 4, 'Fuite d''eau sous l''évier de la cuisine', 'Une fuite importante s''est déclarée au niveau du raccord sous évier. L''eau s''infiltre dans le meuble en bois, intervention souhaitée rapidement.', 'Casablanca', '24 Bd d''Anfa, Maârif', 'URGENT', 'IN_PROGRESS', CURRENT_TIMESTAMP - INTERVAL '2 days'),

-- Demande 2 : Écran iPhone brisé (Casablanca)
(2, 1, 1, 'Remplacement écran cassé iPhone 13', 'Écran fissuré suite à une chute sur le carrelage. Le tactile répond encore partiellement mais l''affichage présente des lignes noires.', 'Casablanca', '24 Bd d''Anfa, Maârif', 'NORMAL', 'QUOTED', CURRENT_TIMESTAMP - INTERVAL '1 day'),

-- Demande 3 : Climatiseur en panne (Marrakech)
(3, 3, 6, 'Climatiseur split ne refroidit plus', 'Le climatiseur Samsung 12000 BTU souffle de l''air tiède malgré la température réglée à 20°C. Probable besoin de recharge de gaz ou nettoyage.', 'Marrakech', '88 Rue de Yougoslavie, Guéliz', 'NORMAL', 'COMPLETED', CURRENT_TIMESTAMP - INTERVAL '10 days'),

-- Demande 4 : Panne électrique générale (Rabat)
(4, 2, 5, 'Disjoncteur général qui saute régulièrement', 'Dès que le four ou le chauffe-eau s''allume, le différentiel se déclenche immédiatement. Risque de court-circuit.', 'Rabat', '15 Av Mohammed VI, Souissi', 'URGENT', 'PENDING', CURRENT_TIMESTAMP - INTERVAL '4 hours');

ALTER SEQUENCE repair_requests_id_seq RESTART WITH 5;

-- =============================================================================
-- 7. Images des pannes (Request Images)
-- =============================================================================
INSERT INTO request_images (id, request_id, image_url) VALUES
(1, 1, 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600'),
(2, 2, 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600'),
(3, 3, 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600');

ALTER SEQUENCE request_images_id_seq RESTART WITH 4;

-- =============================================================================
-- 8. Devis proposés par les artisans (Quotes en DH / MAD)
-- =============================================================================
INSERT INTO quotes (id, request_id, repairer_id, amount, estimated_duration, message, status, created_at) VALUES
-- Devis sur la demande 1 (Fuite d'eau)
(1, 1, 1, 250.00, '1 heure', 'Bonjour Youssef, je peux passer cet après-midi avec les joints et raccords nécessaires. Diagnostic et réparation garantis.', 'ACCEPTED', CURRENT_TIMESTAMP - INTERVAL '1 day 20 hours'),

-- Devis sur la demande 2 (Écran iPhone)
(2, 2, 2, 650.00, '45 minutes', 'Bonjour, écran OLED qualité originale disponible en stock. Remplacement rapide en atelier avec garantie 6 mois.', 'PENDING', CURRENT_TIMESTAMP - INTERVAL '18 hours'),

-- Devis sur la demande 3 (Climatiseur à Marrakech)
(3, 3, 3, 400.00, '2 heures', 'Bonjour Karim, diagnostic de fuite et recharge complète de gaz R410A inclus avec nettoyage des filtres.', 'ACCEPTED', CURRENT_TIMESTAMP - INTERVAL '9 days');

ALTER SEQUENCE quotes_id_seq RESTART WITH 4;

-- =============================================================================
-- 9. Interventions
-- =============================================================================
INSERT INTO interventions (id, request_id, quote_id, client_id, repairer_id, scheduled_at, started_at, completed_at, status, final_amount, repairer_notes) VALUES
-- Intervention 1 : En cours (Plomberie Hassan à Casablanca)
(1, 1, 1, 1, 1, CURRENT_TIMESTAMP - INTERVAL '2 hours', CURRENT_TIMESTAMP - INTERVAL '1 hour', NULL, 'IN_PROGRESS', 250.00, 'Remplacement du siphon et du joint d''étanchéité en cours.'),

-- Intervention 2 : Terminée avec succès (Climatisation Rachid à Marrakech)
(2, 3, 3, 3, 3, CURRENT_TIMESTAMP - INTERVAL '8 days', CURRENT_TIMESTAMP - INTERVAL '8 days', CURRENT_TIMESTAMP - INTERVAL '8 days' + INTERVAL '2 hours', 'COMPLETED', 400.00, 'Recharge effectuée avec succès, vérification de la pression normale et échangeur nettoyé.');

ALTER SEQUENCE interventions_id_seq RESTART WITH 3;

-- =============================================================================
-- 10. Messages (Messagerie intégrée)
-- =============================================================================
INSERT INTO messages (id, sender_id, receiver_id, request_id, content, is_read, read_at, created_at) VALUES
(1, 2, 5, 1, 'Bonjour Hassan, est-ce que vous êtes disponible pour intervenir rapidement aujourd''hui ?', true, CURRENT_TIMESTAMP - INTERVAL '1 day 22 hours', CURRENT_TIMESTAMP - INTERVAL '1 day 23 hours'),
(2, 5, 2, 1, 'Salam Youssef, oui tout à fait, je termine un chantier à Bourgogne et j''arrive vers 15h.', true, CURRENT_TIMESTAMP - INTERVAL '1 day 21 hours', CURRENT_TIMESTAMP - INTERVAL '1 day 21 hours 30 minutes'),
(3, 2, 5, 1, 'Parfait, je vous attends au 24 Bd d''Anfa, 3ème étage.', true, CURRENT_TIMESTAMP - INTERVAL '1 day 20 hours', CURRENT_TIMESTAMP - INTERVAL '1 day 20 hours');

ALTER SEQUENCE messages_id_seq RESTART WITH 4;

-- =============================================================================
-- 11. Notifications
-- =============================================================================
INSERT INTO notifications (id, user_id, title, message, type, reference_type, reference_id, is_read, created_at) VALUES
(1, 2, 'Devis reçu', 'Hassan El Amrani vous a envoyé un devis de 250 DH pour votre fuite d''eau.', 'QUOTE_RECEIVED', 'QUOTE', 1, true, CURRENT_TIMESTAMP - INTERVAL '1 day 20 hours'),
(2, 5, 'Devis accepté !', 'Youssef Alami a accepté votre devis de 250 DH. Rendez-vous confirmé.', 'REQUEST_ACCEPTED', 'INTERVENTION', 1, true, CURRENT_TIMESTAMP - INTERVAL '1 day 19 hours'),
(3, 4, 'Intervention terminée', 'Votre climatiseur a été réparé avec succès par Rachid Berrada.', 'STATUS_UPDATE', 'INTERVENTION', 2, false, CURRENT_TIMESTAMP - INTERVAL '8 days');

ALTER SEQUENCE notifications_id_seq RESTART WITH 4;

-- =============================================================================
-- 12. Avis & Évaluations (Reviews)
-- =============================================================================
INSERT INTO reviews (id, intervention_id, client_id, repairer_id, rating, comment, created_at) VALUES
(1, 2, 3, 3, 5, 'Excellent travail de Rachid à Marrakech. Très ponctuel, poli et efficace. Mon climatiseur refonctionne à merveille !', CURRENT_TIMESTAMP - INTERVAL '7 days');

ALTER SEQUENCE reviews_id_seq RESTART WITH 2;

-- =============================================================================
-- 13. Signalements (Reports pour l'espace Admin)
-- =============================================================================
INSERT INTO reports (id, reporter_id, reported_user_id, request_id, reason, description, status, resolution_notes, resolved_by, resolved_at, created_at) VALUES
(1, 2, 6, 2, 'Tarif jugé excessif', 'Le client a signalé un prix non conforme à la grille indicative pour un devis informel.', 'RESOLVED', 'Vérification effectuée : le devis utilise des pièces d''origine certifiées OLED. Aucune faute constatée, explications fournies au client.', 1, CURRENT_TIMESTAMP - INTERVAL '2 days', CURRENT_TIMESTAMP - INTERVAL '5 days'),
(2, 3, 5, NULL, 'Retard non prévenu', 'L''artisan a eu un retard de 45 minutes lors du premier contact téléphonique.', 'NEW', NULL, NULL, NULL, CURRENT_TIMESTAMP - INTERVAL '1 day');

ALTER SEQUENCE reports_id_seq RESTART WITH 3;

-- =============================================================================
-- 14. Journal d'Audit Administrateur (Admin Actions)
-- =============================================================================
INSERT INTO admin_actions (id, admin_id, action_type, target_entity, target_id, reason, details, created_at) VALUES
(1, 1, 'VERIFY_REPAIRER', 'REPAIRER', 1, 'Validation des pièces justificatives', 'Vérification de la CIN BK349821 et validation du statut Artisan certifié.', CURRENT_TIMESTAMP - INTERVAL '15 days'),
(2, 1, 'RESOLVE_REPORT', 'REPORT', 1, 'Clôture du signalement n°1', 'Le tarif a été justifié par la facture fournisseur de la pièce détachée.', CURRENT_TIMESTAMP - INTERVAL '2 days');

ALTER SEQUENCE admin_actions_id_seq RESTART WITH 3;
