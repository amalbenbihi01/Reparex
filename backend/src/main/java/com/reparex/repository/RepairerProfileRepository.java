package com.reparex.repository;

import com.reparex.entity.RepairerProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RepairerProfileRepository extends JpaRepository<RepairerProfile, Long> {

    Optional<RepairerProfile> findByUserId(Long userId);

    List<RepairerProfile> findByCityIgnoreCaseAndIsAvailableTrue(String city);

    List<RepairerProfile> findByIsAvailableTrueOrderByRatingAverageDesc();
}
