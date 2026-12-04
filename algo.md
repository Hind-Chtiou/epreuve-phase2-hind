
## Partie 2 : algorithme de la commande

### Pseudo-code

```text
ALGORITHME PrixCommande

VARIABLES
    nb, i, quantite : ENTIER
    prix, total, remise, totalApresRemise, livraison, aPayer : REEL

DÉBUT

    AFFICHER "Donner le nombre de produits différents :"
    LIRE nb

    total <- 0

    POUR i ALLANT DE 1 À nb FAIRE

        AFFICHER "Donner le prix unitaire du produit :"
        LIRE prix

        AFFICHER "Donner la quantité du produit :"
        LIRE quantite

        total <- total + (prix * quantite)

    FIN POUR

    SI total >= 500 ALORS
        remise <- total * 10 / 100

    SINON SI total >= 300 ALORS
        remise <- total * 5 / 100

    SINON
        remise <- 0

    FIN SI

    totalApresRemise <- total - remise

    SI totalApresRemise < 200 ALORS
        livraison <- 30

    SINON
        livraison <- 0

    FIN SI

    aPayer <- total - remise + livraison

    AFFICHER "Total de la commande :", total
    AFFICHER "Remise :", remise
    AFFICHER "Frais de livraison :", livraison
    AFFICHER "Prix à payer :", aPayer

FIN
```

### Tableau de suivi

Commande : 2 produits.

Produit 1 : 120 DH × 2.

Produit 2 : 72 DH × 1.

| Instruction | nb | i | prix | quantite | total | remise | livraison | aPayer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| LIRE nb | 2 | - | - | - | - | - | - | - |
| total <- 0 | 2 | - | - | - | 0 | - | - | - |
| Début du POUR | 2 | 1 | - | - | 0 | - | - | - |
| LIRE prix | 2 | 1 | 120 | - | 0 | - | - | - |
| LIRE quantite | 2 | 1 | 120 | 2 | 0 | - | - | - |
| Calcul du total | 2 | 1 | 120 | 2 | 240 | - | - | - |
| Itération suivante | 2 | 2 | - | - | 240 | - | - | - |
| LIRE prix | 2 | 2 | 72 | - | 240 | - | - | - |
| LIRE quantite | 2 | 2 | 72 | 1 | 240 | - | - | - |
| Calcul du total | 2 | 2 | 72 | 1 | 312 | - | - | - |
| SI total >= 500 : FAUX | 2 | 2 | 72 | 1 | 312 | - | - | - |
| SINON SI total >= 300 : VRAI | 2 | 2 | 72 | 1 | 312 | 15,60 | - | - |
| Calcul total après remise | 2 | 2 | 72 | 1 | 312 | 15,60 | - | - |
| SI totalApresRemise < 200 : FAUX | 2 | 2 | 72 | 1 | 312 | 15,60 | 0 | - |
| Calcul du prix à payer | 2 | 2 | 72 | 1 | 312 | 15,60 | 0 | 296,40 |
| AFFICHER les résultats | 2 | 2 | 72 | 1 | 312 | 15,60 | 0 | 296,40 |
