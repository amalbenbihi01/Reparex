package com.reparex.repository;

import com.reparex.entity.RepairRequest;
import com.reparex.entity.RequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RepairRequestRepository extends JpaRepository<RepairRequest, Long> {

    List<RepairRequest> findByClientIdOrderByCreatedAtDesc(Long clientId);

    List<RepairRequest> findByCategoryIdAndCityIgnoreCase(Long categoryId, String city);

    List<RepairRequest> findByStatus(RequestStatus status);
}
