/* 
Crea una classe User per la creazione di oggetti di tipo “utente”. 
Il suo costruttore dovrà inizializzare ogni oggetto utente con i seguenti attributi:
- firstName- lastName- age- location 

Aggiungi alla classe User anche un metodo che restituisca
 il confronto con l'età di un'altra persona. Ad esempio, date due istanze
  della classe utente “x” e “y” inizializzate con le proprietà sopra descritte,
   il metodo dovrà restituire una frase simile a “x è più vecchio di y”
    a seconda del risultato del confronto. 
    
    Crea degli oggetti a
     partire dalla classe User e verifica che la comparazione
      tra le età funzioni correttamente.

*/

console.log("Esercizio 1******************************************");
class User {
    constructor(firstName, lastName, age, location) {
        this.name = firstName;
        this.surname = lastName;
        this.age = age;
        this.userLocation = location;
    }

    comparison (user) {
        
        if(this.age > user.age){
            console.log(` ${this.name} che ha ${this.age} anni è piu vecchio di ${user.name} che ha ${user.age} anni`);
        }else if(this.age < user.age){
            console.log(` ${this.name} che ha ${this.age} anni è più giovane di ${user.name} che ha ${user.age} anni`);
        }else{
            console.log(` ${this.name} che ha ${this.age} anni e ${user.name} che ha ${user.age} anni hanno la stessa età`);
        }
    }
}

const userX = new User("John", "Wick", 61, "Canada");

const userY = new User("Dobri", "Dobrev", 37, "Bulgaria");

userX.comparison(userY);



/*
Crea un form per la creazione di oggetti “Pet” (animali domestici). 

La classe Pet dovrà essere dotata delle seguenti proprietà:-
 petName- ownerName- species // (cane, gatto, coniglio etc.)- breed // (labrador, soriano, nano etc.)
 //  Nella classe che utilizzerai per creare questi oggetti aggiungi
 //  anche un metodo che restituisca true se due animali condividono lo stesso padrone.
 //  Crea, raccogliendo i dati dal form,
 //  diverse istanze della classe Pet e mostrane i dati in una lista sottostante.

*/
console.log("Esercizio 2******************************************");

class Pet {
    constructor(petName, ownerName, species, breed) {
        this.petName = petName;
        this.ownerName = ownerName;
        this.species = species;
        this.breed = breed;
    }

    checkOwner(owner){
        if(this.ownerName === owner.ownerName){
            console.log(`${this.petName} e ${owner.petName} hanno lo stesso padrone (${this.ownerName}).`);
            return true;
        } else {
            console.log(`${this.petName} (padrone: ${this.ownerName}) e ${owner.petName} (padrone: ${owner.ownerName}) hanno padroni diversi.`);
            return false;
        }
    }

}

const animalOne = new Pet("Jeniffer", "Thomas", "gatto", "Soriano");
const animalTwo = new Pet("Lucas", "Thomas", "cane", "Labrador");
const animalThree = new Pet("Tommy", "John", "coniglio", "Nano");

animalTwo.checkOwner(animalThree);
animalOne.checkOwner(animalTwo);
animalThree.checkOwner(animalOne);

// Array per memorizzare gli animali
const pets = [animalOne, animalTwo, animalThree];

// Gestione del form e visualizzazione
document.addEventListener('DOMContentLoaded', function() {
    // Mostra risultati esercizio 1
    const usersResultDiv = document.getElementById('users-result');
    if (usersResultDiv) {
        const originalConsoleLog = console.log;
        let userComparisonResult = '';
        
        console.log = function(message) {
            userComparisonResult += message + '<br>';
            originalConsoleLog.apply(console, arguments);
        };
        
        userX.comparison(userY);
        console.log = originalConsoleLog;
        usersResultDiv.innerHTML = userComparisonResult;
    }
    
    // Gestione form animali
    const petForm = document.getElementById('pet-form');
    const petsContainer = document.getElementById('pets-container');
    
    if (petForm && petsContainer) {
        // Mostra animali iniziali
        mostraAnimali();
        
        // Dizionario delle razze per ogni specie
        const razzePerSpecie = {
            'cane': ['Labrador'],
            'gatto': ['Soriano'],
            'coniglio': ['Nano']
        };
        
        // Aggiorna le opzioni delle razze quando cambia la specie
        const speciesSelect = document.getElementById('species');
        const breedSelect = document.getElementById('breed');
        
        speciesSelect.addEventListener('change', function() {
            const selectedSpecies = this.value;
            breedSelect.innerHTML = '<option value="">Seleziona una razza</option>';
            
            if (selectedSpecies && razzePerSpecie[selectedSpecies]) {
                razzePerSpecie[selectedSpecies].forEach(razza => {
                    const option = document.createElement('option');
                    option.value = razza;
                    option.textContent = razza;
                    breedSelect.appendChild(option);
                });
            }
        });
        
        // Gestione invio form
        petForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Ottieni valori dal form
            const petName = document.getElementById('petName').value;
            const ownerName = document.getElementById('ownerName').value;
            const species = document.getElementById('species').value;
            const breed = document.getElementById('breed').value;
            
            // Crea e aggiungi nuovo animale
            const newPet = new Pet(petName, ownerName, species, breed);
            pets.push(newPet);
            
            // Aggiorna lista e resetta form
            mostraAnimali();
            petForm.reset();
            breedSelect.innerHTML = '<option value="">Seleziona una razza</option>';
        });
    }
});

//  mostrare gli animali
function mostraAnimali() {
    const petsContainer = document.getElementById('pets-container');
    if (!petsContainer) return;
    
    petsContainer.innerHTML = '';
    
    // Crea tabella per gli animali
    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';
    table.innerHTML = `
        <tr>
            <th style="text-align: left; padding: 8px; border-bottom: 1px solid #ddd;">Nome</th>
            <th style="text-align: left; padding: 8px; border-bottom: 1px solid #ddd;">Padrone</th>
            <th style="text-align: left; padding: 8px; border-bottom: 1px solid #ddd;">Specie</th>
            <th style="text-align: left; padding: 8px; border-bottom: 1px solid #ddd;">Razza</th>
            <th style="text-align: left; padding: 8px; border-bottom: 1px solid #ddd;">Azioni</th>
        </tr>
    `;
    
    // Aggiungi ogni animale alla tabella
    pets.forEach((pet, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td style="padding: 8px; border-bottom: 1px solid #444;">${pet.petName}</td>
            <td style="padding: 8px; border-bottom: 1px solid #444;">${pet.ownerName}</td>
            <td style="padding: 8px; border-bottom: 1px solid #444;">${pet.species}</td>
            <td style="padding: 8px; border-bottom: 1px solid #444;">${pet.breed}</td>
            <td style="padding: 8px; border-bottom: 1px solid #444;">
                <select id="compare-with-${index}">
                    ${pets.map((p, i) => {
                        if (i !== index) {
                            return `<option value="${i}">${p.petName}</option>`;
                        }
                        return '';
                    }).join('')}
                </select>
                <button class="check-btn" data-index="${index}">Confronta</button>
                <div id="result-${index}"></div>
            </td>
        `;
        table.appendChild(row);
    });
    
    petsContainer.appendChild(table);
    
    // Aggiungi event listener ai pulsanti di confronto
    document.querySelectorAll('.check-btn').forEach(button => {
        button.addEventListener('click', function() {
            const petIndex = parseInt(this.getAttribute('data-index'));
            const compareWithIndex = parseInt(document.getElementById(`compare-with-${petIndex}`).value);
            const resultDiv = document.getElementById(`result-${petIndex}`);
            
            // Esegui il confronto
            const result = pets[petIndex].checkOwner(pets[compareWithIndex]);
            
            // Mostra il risultato
            resultDiv.textContent = result ? 
                `${pets[petIndex].petName} e ${pets[compareWithIndex].petName} hanno lo stesso padrone` : 
                `${pets[petIndex].petName} e ${pets[compareWithIndex].petName} hanno padroni diversi`;
        });
    });
}