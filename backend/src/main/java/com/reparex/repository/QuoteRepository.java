package com.reparex.repository;

import com.reparex.entity.Quote;
import com.reparex.entity.QuoteStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface QuoteRepository extends JpaRepository<Quote, Long> {

    List<Quote> findByRequestIdOrderByCreatedAtDesc(Long requestId);

    List<Quote> findByRepairerIdOrderByCreatedAtDesc(Long repairerId);

    Optional<Quote> findByRequestIdAndRepairerId(Long requestId, Long repairerId);

    List<Quote> findByStatus(QuoteStatus status);
}
