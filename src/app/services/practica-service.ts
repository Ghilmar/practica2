import { inject, Service } from '@angular/core';
import { collection, Firestore, onSnapshot } from '@angular/fire/firestore';

@Service()
export class PracticaService {
    num1 : number = 0;
    num2 : number = 0;
    restar() {
        console.log(this.num1 - this.num2);
    }
    db = inject(Firestore);

        getAll() {
            const docRef = collection(this.db, 'inscritos');
            onSnapshot(docRef, (snapshot) => {
                snapshot.docs.forEach((doc) => {
                    console.log(doc.data());
                });
            });
        }
}


