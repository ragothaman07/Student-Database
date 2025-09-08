package com.rago.student_spring.mode; // ✅ Recommended to fix package name from `mode` to `model`

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.*;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor

public class Student {

    @Id
    private Long id;

    private String name;

    private String dept;

    private Double cgpa;
}
