# 5.1 Conexión y autenticación segura (`git remote`, SSH)

Para respaldar tu código y colaborar con otros, conectas tu repositorio local con un servidor remoto como **GitHub**.

## Gestionar repositorios remotos (`git remote`)
Por convención, el servidor remoto principal se llama **`origin`**:

```bash
git remote -v                                # Muestra las URLs remotas configuradas (fetch y push)
git remote add origin git@github.com:usuario/repo.git   # Vincula un repo local nuevo con GitHub
git remote set-url origin git@github.com:usuario/repo.git # Cambia la URL (ej. de HTTPS a SSH)
git remote remove origin                     # Elimina la conexión con el remoto
```

---

## Configurar llaves SSH para GitHub (Recomendado en Linux)
Usar SSH evita tener que escribir usuario y *token* cada vez que haces `git push` o `git pull`:

```bash
# 1. Genera un par de llaves modernas (Ed25519) con tu correo de GitHub
ssh-keygen -t ed25519 -C "tu_correo@ejemplo.com"

# 2. Inicia el agente SSH y registra tu llave privada
eval "\$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# 3. Muestra tu llave pública en pantalla para copiarla
cat ~/.ssh/id_ed25519.pub
```

### Pasos en GitHub:
1. Copia toda la salida del comando `cat` (empieza con `ssh-ed25519...`).
2. Ve a **GitHub -> Settings -> SSH and GPG keys -> New SSH key**.
3. Pega la clave, ponle un título (ej. `Laptop Ubuntu`) y guarda.
4. Verifica la conexión desde tu terminal:
   ```bash
   ssh -T git@github.com
   # Salida esperada: Hi usuario! You've successfully authenticated...
   ```

---

## Autenticación por HTTPS (*Personal Access Token*)
Si usas URLs HTTPS (`https://github.com...`), GitHub **no acepta tu contraseña normal** de cuenta. Debes generar un **Personal Access Token (PAT)** en *Settings -> Developer settings -> Personal access tokens* y pegarlo cuando la terminal te pida la contraseña.
