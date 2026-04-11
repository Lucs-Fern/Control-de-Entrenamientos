

-- usar la base de datos

-- TABLA ROLES
CREATE TABLE roles (

  id SERIAL PRIMARY KEY,
  -- identificador único del rol

  name VARCHAR(50) UNIQUE NOT NULL
  -- nombre del rol ej admin user

);

-- insertar roles básicos
INSERT INTO roles (name) VALUES ('admin'), ('user');


-- TABLA USERS

CREATE TABLE users (

  id SERIAL PRIMARY KEY,
  -- id autoincremental

  email VARCHAR(100) UNIQUE NOT NULL,
  -- correo único

  password TEXT NOT NULL,
  -- contraseña encriptada

  name VARCHAR(100),
  -- nombre del usuario

  role_id INTEGER,
  -- referencia al rol

  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  -- fecha de creación

  CONSTRAINT fk_role
  FOREIGN KEY (role_id)
  REFERENCES roles(id)

);

insert into users (email, password, name, role_id) values ('admin@gmail.com','contraseña','Adim',1);


-- PRUEBAS


-- ver roles
SELECT * FROM roles;

-- ver usuarios
SELECT * FROM users;