package com.reparex.repository;

import com.reparex.entity.Intervention;
import com.reparex.entity.InterventionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InterventionRepository extends JpaRepository<Intervention, Long> {

    Optional<Intervention> findByRequestId(Long requestId);

    Optional<Intervention> findByQuoteId(Long quoteId);

    List<Intervention> findByClientIdOrderByCreatedAtDesc(Long clientId);

    List<Intervention> findByRepairerIdOrderByCreatedAtDesc(Long repairerId);

    List<Intervention> findByStatus(InterventionStatus status);
}
