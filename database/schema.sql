-- =============================================================================
-- RepareX - Schéma de Base de Données PostgreSQL
-- Étape 6 : Préparation du backend (Java / Spring Boot / Spring Data JPA)
-- =============================================================================

-- Suppression propre des tables en cas de réinitialisation (ordre inverse des dépendances)
DROP TABLE IF EXISTS admin_actions CASCADE;
DROP TABLE IF EXISTS reports CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS interventions CASCADE;
DROP TABLE IF EXISTS quotes CASCADE;
DROP TABLE IF EXISTS request_images CASCADE;
DROP TABLE IF EXISTS repair_requests CASCADE;
DROP TABLE IF EXISTS repairer_categories CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS repairer_profiles CASCADE;
DROP TABLE IF EXISTS client_profiles CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- =============================================================================
-- FONCTIONS D'INTÉGRITÉ ET D'AUDIT (PL/pgSQL)
-- =============================================================================

-- 1. Mise à jour automatique de la colonne updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 2. Vérification de la correspondance du rôle CLIENT
CREATE OR REPLACE FUNCTION check_client_profile_role()
RETURNS TRIGGER AS $$
DECLARE
    v_role VARCHAR(20);
BEGIN
    SELECT role INTO v_role FROM users WHERE id = NEW.user_id;
    IF v_role != 'CLIENT' THEN
        RAISE EXCEPTION 'Incohérence de rôle : l''utilisateur % possède le rôle %, attendu CLIENT', NEW.user_id, v_role;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 3. Vérification de la correspondance du rôle REPAIRER
CREATE OR REPLACE FUNCTION check_repairer_profile_role()
RETURNS TRIGGER AS $$
DECLARE
    v_role VARCHAR(20);
BEGIN
    SELECT role INTO v_role FROM users WHERE id = NEW.user_id;
    IF v_role != 'REPAIRER' THEN
        RAISE EXCEPTION 'Incohérence de rôle : l''utilisateur % possède le rôle %, attendu REPAIRER', NEW.user_id, v_role;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 4. Vérification de la cohérence globale d'une intervention
CREATE OR REPLACE FUNCTION check_intervention_consistency()
RETURNS TRIGGER AS $$
DECLARE
    v_quote_request_id BIGINT;
    v_quote_repairer_id BIGINT;
    v_request_client_id BIGINT;
BEGIN
    -- Récupération des informations du devis
    SELECT request_id, repairer_id INTO v_quote_request_id, v_quote_repairer_id
    FROM quotes WHERE id = NEW.quote_id;

    -- Récupération du client de la demande
    SELECT client_id INTO v_request_client_id
    FROM repair_requests WHERE id = NEW.request_id;

    -- Vérification 1 : Le devis doit appartenir à la demande
    IF v_quote_request_id != NEW.request_id THEN
        RAISE EXCEPTION 'Incohérence : le devis % n''est pas rattaché à la demande %', NEW.quote_id, NEW.request_id;
    END IF;

    -- Vérification 2 : Le réparateur doit être celui qui a émis le devis
    IF NEW.repairer_id != v_quote_repairer_id THEN
        RAISE EXCEPTION 'Incohérence : le réparateur % ne correspond pas à l''artisan du devis %', NEW.repairer_id, v_quote_repairer_id;
    END IF;

    -- Vérification 3 : Le client doit être l'auteur de la demande
    IF NEW.client_id != v_request_client_id THEN
        RAISE EXCEPTION 'Incohérence : le client % ne correspond pas à l''auteur de la demande %', NEW.client_id, v_request_client_id;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 5. Vérification de la cohérence et éligibilité d'un avis client
CREATE OR REPLACE FUNCTION check_review_consistency()
RETURNS TRIGGER AS $$
DECLARE
    v_intervention_client_id BIGINT;
    v_intervention_repairer_id BIGINT;
    v_intervention_status VARCHAR(25);
BEGIN
    SELECT client_id, repairer_id, status INTO v_intervention_client_id, v_intervention_repairer_id, v_intervention_status
    FROM interventions WHERE id = NEW.intervention_id;

    -- Vérification 1 : L'intervention doit être terminée pour être notée
    IF v_intervention_status != 'COMPLETED' THEN
        RAISE EXCEPTION 'Impossible de publier un avis : l''intervention % a le statut % (seul COMPLETED est éligible)', NEW.intervention_id, v_intervention_status;
    END IF;

    -- Vérification 2 : Le client doit être celui de l'intervention
    IF NEW.client_id != v_intervention_client_id THEN
        RAISE EXCEPTION 'Incohérence : le client % ne correspond pas au client de l''intervention %', NEW.client_id, NEW.intervention_id;
    END IF;

    -- Vérification 3 : Le réparateur doit être celui de l'intervention
    IF NEW.repairer_id != v_intervention_repairer_id THEN
        RAISE EXCEPTION 'Incohérence : le réparateur % ne correspond pas à l''artisan de l''intervention %', NEW.repairer_id, NEW.intervention_id;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =============================================================================
-- 1. TABLE : users (Authentification et informations transversales)
-- =============================================================================
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL UNIQUE,
    role VARCHAR(20) NOT NULL,
    status VARCHAR(25) NOT NULL DEFAULT 'ACTIVE',
    avatar_url VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_users_role CHECK (role IN ('CLIENT', 'REPAIRER', 'ADMIN')),
    CONSTRAINT chk_users_status CHECK (status IN ('ACTIVE', 'SUSPENDED', 'PENDING_VERIFICATION'))
);

CREATE TRIGGER trg_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================================================
-- 2. TABLE : client_profiles (Profil détaillé d'un client particulier)
-- =============================================================================
CREATE TABLE client_profiles (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    address VARCHAR(255),
    latitude NUMERIC(9, 6),
    longitude NUMERIC(9, 6),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_client_profiles_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TRIGGER trg_client_profiles_updated_at
BEFORE UPDATE ON client_profiles
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_check_client_role
BEFORE INSERT OR UPDATE OF user_id ON client_profiles
FOR EACH ROW EXECUTE FUNCTION check_client_profile_role();

-- =============================================================================
-- 3. TABLE : repairer_profiles (Profil professionnel d'un artisan réparateur)
-- =============================================================================
CREATE TABLE repairer_profiles (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    bio TEXT,
    city VARCHAR(100) NOT NULL,
    address VARCHAR(255),
    experience_years INT NOT NULL DEFAULT 0,
    is_available BOOLEAN NOT NULL DEFAULT TRUE,
    verified BOOLEAN NOT NULL DEFAULT FALSE,
    cin_or_rc_number VARCHAR(50),
    rating_average NUMERIC(3, 2) NOT NULL DEFAULT 0.00,
    reviews_count INT NOT NULL DEFAULT 0,
    latitude NUMERIC(9, 6),
    longitude NUMERIC(9, 6),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_repairer_profiles_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT chk_repairer_experience CHECK (experience_years >= 0),
    CONSTRAINT chk_repairer_rating CHECK (rating_average >= 0.00 AND rating_average <= 5.00),
    CONSTRAINT chk_repairer_reviews_count CHECK (reviews_count >= 0)
);

CREATE TRIGGER trg_repairer_profiles_updated_at
BEFORE UPDATE ON repairer_profiles
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_check_repairer_role
BEFORE INSERT OR UPDATE OF user_id ON repairer_profiles
FOR EACH ROW EXECUTE FUNCTION check_repairer_profile_role();

-- =============================================================================
-- 4. TABLE : categories (Catégories de pannes / métiers de réparation)
-- =============================================================================
CREATE TABLE categories (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(50) NOT NULL,
    description VARCHAR(255),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TRIGGER trg_categories_updated_at
BEFORE UPDATE ON categories
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================================================
-- 5. TABLE : repairer_categories (Table de jointure N:M Réparateur - Catégories)
-- =============================================================================
CREATE TABLE repairer_categories (
    repairer_id BIGINT NOT NULL,
    category_id BIGINT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (repairer_id, category_id),
    CONSTRAINT fk_rep_cat_repairer FOREIGN KEY (repairer_id) REFERENCES repairer_profiles(id) ON DELETE CASCADE,
    CONSTRAINT fk_rep_cat_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- =============================================================================
-- 6. TABLE : repair_requests (Demandes de réparation créées par les clients)
-- =============================================================================
CREATE TABLE repair_requests (
    id BIGSERIAL PRIMARY KEY,
    client_id BIGINT NOT NULL,
    category_id BIGINT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    address VARCHAR(255),
    urgency VARCHAR(20) NOT NULL DEFAULT 'NORMAL',
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_requests_client FOREIGN KEY (client_id) REFERENCES client_profiles(id) ON DELETE RESTRICT,
    CONSTRAINT fk_requests_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT,
    CONSTRAINT chk_requests_urgency CHECK (urgency IN ('NORMAL', 'URGENT')),
    CONSTRAINT chk_requests_status CHECK (status IN ('PENDING', 'QUOTED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'))
);

CREATE TRIGGER trg_repair_requests_updated_at
BEFORE UPDATE ON repair_requests
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================================================
-- 7. TABLE : request_images (Photos illustrant la panne d'une demande)
-- =============================================================================
CREATE TABLE request_images (
    id BIGSERIAL PRIMARY KEY,
    request_id BIGINT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_images_request FOREIGN KEY (request_id) REFERENCES repair_requests(id) ON DELETE CASCADE
);

-- =============================================================================
-- 8. TABLE : quotes (Devis proposés par les réparateurs aux demandes clients)
-- =============================================================================
CREATE TABLE quotes (
    id BIGSERIAL PRIMARY KEY,
    request_id BIGINT NOT NULL,
    repairer_id BIGINT NOT NULL,
    amount NUMERIC(10, 2) NOT NULL,
    estimated_duration VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(25) NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_quotes_request FOREIGN KEY (request_id) REFERENCES repair_requests(id) ON DELETE CASCADE,
    CONSTRAINT fk_quotes_repairer FOREIGN KEY (repairer_id) REFERENCES repairer_profiles(id) ON DELETE RESTRICT,
    CONSTRAINT chk_quotes_amount CHECK (amount > 0),
    CONSTRAINT chk_quotes_status CHECK (status IN ('PENDING', 'ACCEPTED', 'REJECTED', 'EXPIRED')),
    CONSTRAINT uq_repairer_request_quote UNIQUE (request_id, repairer_id)
);

CREATE TRIGGER trg_quotes_updated_at
BEFORE UPDATE ON quotes
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================================================
-- 9. TABLE : interventions (Réparations acceptées et planifiées)
-- =============================================================================
CREATE TABLE interventions (
    id BIGSERIAL PRIMARY KEY,
    request_id BIGINT NOT NULL UNIQUE,
    quote_id BIGINT NOT NULL UNIQUE,
    client_id BIGINT NOT NULL,
    repairer_id BIGINT NOT NULL,
    scheduled_at TIMESTAMP WITH TIME ZONE,
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    status VARCHAR(25) NOT NULL DEFAULT 'SCHEDULED',
    final_amount NUMERIC(10, 2),
    repairer_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_interventions_request FOREIGN KEY (request_id) REFERENCES repair_requests(id) ON DELETE RESTRICT,
    CONSTRAINT fk_interventions_quote FOREIGN KEY (quote_id) REFERENCES quotes(id) ON DELETE RESTRICT,
    CONSTRAINT fk_interventions_client FOREIGN KEY (client_id) REFERENCES client_profiles(id) ON DELETE RESTRICT,
    CONSTRAINT fk_interventions_repairer FOREIGN KEY (repairer_id) REFERENCES repairer_profiles(id) ON DELETE RESTRICT,
    CONSTRAINT chk_interventions_status CHECK (status IN ('SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED')),
    CONSTRAINT chk_interventions_final_amount CHECK (final_amount IS NULL OR final_amount >= 0)
);

CREATE TRIGGER trg_interventions_updated_at
BEFORE UPDATE ON interventions
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_check_intervention_consistency
BEFORE INSERT OR UPDATE ON interventions
FOR EACH ROW EXECUTE FUNCTION check_intervention_consistency();

-- =============================================================================
-- 10. TABLE : messages (Messagerie entre utilisateurs pour une demande)
-- =============================================================================
CREATE TABLE messages (
    id BIGSERIAL PRIMARY KEY,
    sender_id BIGINT NOT NULL,
    receiver_id BIGINT NOT NULL,
    request_id BIGINT,
    content TEXT NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    read_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_messages_sender FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE RESTRICT,
    CONSTRAINT fk_messages_receiver FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE RESTRICT,
    CONSTRAINT fk_messages_request FOREIGN KEY (request_id) REFERENCES repair_requests(id) ON DELETE SET NULL,
    CONSTRAINT chk_messages_no_self CHECK (sender_id != receiver_id)
);

-- =============================================================================
-- 11. TABLE : notifications (Alertes et notifications push/in-app)
-- =============================================================================
CREATE TABLE notifications (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) NOT NULL,
    reference_type VARCHAR(50),
    reference_id BIGINT,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =============================================================================
-- 12. TABLE : reviews (Évaluations et notes laissées par les clients)
-- =============================================================================
CREATE TABLE reviews (
    id BIGSERIAL PRIMARY KEY,
    intervention_id BIGINT NOT NULL UNIQUE,
    client_id BIGINT NOT NULL,
    repairer_id BIGINT NOT NULL,
    rating INT NOT NULL,
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_reviews_intervention FOREIGN KEY (intervention_id) REFERENCES interventions(id) ON DELETE RESTRICT,
    CONSTRAINT fk_reviews_client FOREIGN KEY (client_id) REFERENCES client_profiles(id) ON DELETE RESTRICT,
    CONSTRAINT fk_reviews_repairer FOREIGN KEY (repairer_id) REFERENCES repairer_profiles(id) ON DELETE RESTRICT,
    CONSTRAINT chk_reviews_rating CHECK (rating >= 1 AND rating <= 5)
);

CREATE TRIGGER trg_reviews_updated_at
BEFORE UPDATE ON reviews
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_check_review_consistency
BEFORE INSERT OR UPDATE ON reviews
FOR EACH ROW EXECUTE FUNCTION check_review_consistency();

-- =============================================================================
-- 13. TABLE : reports (Signalements pour modération admin)
-- =============================================================================
CREATE TABLE reports (
    id BIGSERIAL PRIMARY KEY,
    reporter_id BIGINT NOT NULL,
    reported_user_id BIGINT NOT NULL,
    request_id BIGINT,
    reason VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    status VARCHAR(25) NOT NULL DEFAULT 'NEW',
    resolution_notes TEXT,
    resolved_by BIGINT,
    resolved_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_reports_reporter FOREIGN KEY (reporter_id) REFERENCES users(id) ON DELETE RESTRICT,
    CONSTRAINT fk_reports_reported FOREIGN KEY (reported_user_id) REFERENCES users(id) ON DELETE RESTRICT,
    CONSTRAINT fk_reports_request FOREIGN KEY (request_id) REFERENCES repair_requests(id) ON DELETE SET NULL,
    CONSTRAINT fk_reports_admin FOREIGN KEY (resolved_by) REFERENCES users(id) ON DELETE SET NULL,
    CONSTRAINT chk_reports_status CHECK (status IN ('NEW', 'IN_PROGRESS', 'RESOLVED', 'DISMISSED')),
    CONSTRAINT chk_reports_no_self CHECK (reporter_id != reported_user_id)
);

CREATE TRIGGER trg_reports_updated_at
BEFORE UPDATE ON reports
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================================================
-- 14. TABLE : admin_actions (Journal d'audit des actions administrateur)
-- =============================================================================
CREATE TABLE admin_actions (
    id BIGSERIAL PRIMARY KEY,
    admin_id BIGINT NOT NULL,
    action_type VARCHAR(50) NOT NULL,
    target_entity VARCHAR(50) NOT NULL,
    target_id BIGINT NOT NULL,
    reason TEXT,
    details TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_admin_actions_admin FOREIGN KEY (admin_id) REFERENCES users(id) ON DELETE RESTRICT
);

-- =============================================================================
-- INDEX POUR L'OPTIMISATION DES REQUÊTES CRITIQUES
-- =============================================================================
-- Users & Profils
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_client_profiles_city ON client_profiles(city);
CREATE INDEX idx_repairer_profiles_city ON repairer_profiles(city);
CREATE INDEX idx_repairer_profiles_available ON repairer_profiles(is_available);
CREATE INDEX idx_repairer_profiles_rating ON repairer_profiles(rating_average DESC);

-- Demandes & Devis
CREATE INDEX idx_repair_requests_client ON repair_requests(client_id);
CREATE INDEX idx_repair_requests_category ON repair_requests(category_id);
CREATE INDEX idx_repair_requests_status ON repair_requests(status);
CREATE INDEX idx_repair_requests_city ON repair_requests(city);
CREATE INDEX idx_quotes_request ON quotes(request_id);
CREATE INDEX idx_quotes_repairer ON quotes(repairer_id);
CREATE INDEX idx_quotes_status ON quotes(status);

-- Interventions
CREATE INDEX idx_interventions_client ON interventions(client_id);
CREATE INDEX idx_interventions_repairer ON interventions(repairer_id);
CREATE INDEX idx_interventions_status ON interventions(status);

-- Messages, Notifications & Signalements
CREATE INDEX idx_messages_conversation ON messages(sender_id, receiver_id);
CREATE INDEX idx_messages_request ON messages(request_id);
CREATE INDEX idx_notifications_user_unread ON notifications(user_id, is_read);
CREATE INDEX idx_reviews_repairer ON reviews(repairer_id);
CREATE INDEX idx_reports_status ON reports(status);
CREATE INDEX idx_admin_actions_admin ON admin_actions(admin_id);
