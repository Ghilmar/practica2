import { inject, Service } from '@angular/core';
import { addDoc, collection, doc, Firestore, onSnapshot, setDoc } from '@angular/fire/firestore';
import { InscritosModel } from '../../domain/models/inscritos_model';

@Service()
export class EventAdmin {
    db = inject(Firestore);

        getAll() {
            const docRef = collection(this.db, 'admin');
            onSnapshot(docRef, (snapshot) => {
                snapshot.docs.forEach((doc) => {
                    console.log(doc.data());
                });
            });
        } 
        
        
        addItem(item:InscritosModel){
            const docRef = doc(this.db , 'inscritos', item.ci)
            setDoc(docRef, item)
        }
}
