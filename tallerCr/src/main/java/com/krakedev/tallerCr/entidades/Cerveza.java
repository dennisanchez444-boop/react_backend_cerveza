package com.krakedev.tallerCr.entidades;

import jakarta.persistence.*;
import org.hibernate.annotations.JdbcType;
import org.hibernate.type.descriptor.jdbc.BinaryJdbcType;

@Entity
@Table(name = "cervezas")
public class Cerveza {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;

	@Column(nullable = false, length = 100)
	private String nombre;

	@Column(nullable = false, length = 255)
	private String estilo;

	@Column(name = "mime_type", nullable = false)
	private String mimeType;

	@Lob
	@Column(name = "foto", columnDefinition = "bytea", nullable = false)
	@JdbcType(BinaryJdbcType.class) 
	private byte[] foto;

	public Cerveza() {
	}

	public Cerveza(Integer id, String nombre, String estilo, String mimeType, byte[] foto) {
		this.id = id;
		this.nombre = nombre;
		this.estilo = estilo;
		this.mimeType = mimeType;
		this.foto = foto;
	}

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

	public String getNombre() {
		return nombre;
	}

	public void setNombre(String nombre) {
		this.nombre = nombre;
	}

	public String getEstilo() {
		return estilo;
	}

	public void setEstilo(String estilo) {
		this.estilo = estilo;
	}

	public String getMimeType() {
		return mimeType;
	}

	public void setMimeType(String mimeType) {
		this.mimeType = mimeType;
	}

	public byte[] getFoto() {
		return foto;
	}

	public void setFoto(byte[] foto) {
		this.foto = foto;
	}
}