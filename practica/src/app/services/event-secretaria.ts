import { inject, Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { SecretariaModel } from '../../domain/models/secretaria_model';
import { collection, doc, Firestore, onSnapshot, setDoc } from '@angular/fire/firestore';

@Service()
export class EventSecretaria {

    db =  inject(Firestore)

    secretariaForm :  FormGroup = new FormGroup({
        nombre : new FormControl ('', [Validators.required, Validators.minLength(5)]),
        apellido : new FormControl ('' , Validators.required),
        direccion : new FormControl ('', Validators.required),
        ci : new FormControl ('', Validators.required),
        
    })
    private secretarias = new BehaviorSubject<SecretariaModel[]>([]);

    getAll(){
        const docRef = collection(this.db, 'secretarias');
        onSnapshot(docRef, (secretariass) => {
            this.secretarias.next(
                secretariass.docs.map((doc) => {
                    return doc.data() as SecretariaModel
                })
            )
        });

        return this.secretarias.asObservable();
    }

     addNueva(item:SecretariaModel){
        const docRef = doc(this.db , 'secretarias', item.ci)
        setDoc(docRef, item)
    }   
    

}
