# 7.5 Productividad, alias y herramientas visuales (`lazygit`)

Personalizar tu entorno de Git ahorra cientos de pulsaciones de teclado cada semana.

## 1. Alias recomendados en `~/.gitconfig`
Puedes crear atajos cortos para tus comandos largos favoritos:

```bash
git config --global alias.st "status -s"
git config --global alias.co "checkout"
git config --global alias.sw "switch"
git config --global alias.br "branch"
git config --global alias.cm "commit -m"
git config --global alias.lg "log --oneline --graph --decorate --all"
git config --global alias.undo "reset --soft HEAD~1"
```
Ahora podrás escribir simplemente `git st`, `git lg` o `git undo`.

---

## 2. Firma verificada de commits con llave SSH
Para que tus commits muestren la insignia verde **`Verified`** en GitHub demostrando que realmente los hiciste tú:

```bash
git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519.pub
git config --global commit.gpgsign true
```
*(Recuerda agregar esa misma llave pública en GitHub -> Settings -> SSH and GPG keys -> New SSH key seleccionando **Key type: Signing Key**).*

---

## 3. Clientes visuales en terminal (TUI): `lazygit`
Si prefieres una interfaz visual rápida sin salir de la terminal para hacer *staging* parcial, resolver conflictos, gestionar *stashes* o hacer *rebase interactivo*:

```bash
# Instalación rápida en Ubuntu / Debian
LAZYGIT_VERSION=\$(curl -s "https://github.com" | grep -Po '"tag_name": "v\K[^"]*')
curl -Lo lazygit.tar.gz "https://github.com{LAZYGIT_VERSION}_Linux_x86_64.tar.gz"
tar xf lazygit.tar.gz lazygit
sudo install lazygit /usr/local/bin && rm lazygit lazygit.tar.gz

# Ejecutar dentro de cualquier repositorio
lazygit
```
