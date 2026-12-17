import { inject, Service } from '@angular/core';
import { collection, Firestore, onSnapshot } from '@angular/fire/firestore';

@Service()
export class EventInscritos {
    db = inject(Firestore);

        getAll() {
            const docRef = collection(this.db, 'administradores');
            onSnapshot(docRef, (snapshot) => {
                snapshot.docs.forEach((doc) => {
                    console.log(doc.data());
                });
            });
        }   
}
