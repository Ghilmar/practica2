import { inject, Service } from '@angular/core';
import { addDoc, collection, doc, Firestore, onSnapshot, setDoc } from '@angular/fire/firestore';
import { ClienteModel } from '../../domain/models/client_model';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { BehaviorSubject } from 'rxjs';

@Service()
export class EventCliente {
    db = inject (Firestore);


    clientForm : FormGroup = new FormGroup({
            nombre : new FormControl ('', [Validators.required, Validators.minLength(5)]),
            apellido : new FormControl ('' , Validators.required),
            direccion : new FormControl ('', Validators.required),
            celular : new FormControl ('', Validators.required),
            ci : new FormControl ('', Validators.required),
    });


    clients = new BehaviorSubject<ClienteModel[]>([]);

    getAll(){
        const docRef = collection(this.db, 'clientes');
        onSnapshot(docRef, (clientes) => {
            this.clients.next(
                clientes.docs.map((doc) => {
                    return doc.data() as ClienteModel
                })
            )
        });

        return this.clients.asObservable();
    }

    addNuevo(item:ClienteModel){
                const docRef = doc(this.db , 'clientes', item.ci)
                setDoc(docRef, item)
            }

    adicionarCliente(item:ClienteModel){
        const docRef = collection(this.db , 'clientes')
        addDoc(docRef, item)
    }




}
