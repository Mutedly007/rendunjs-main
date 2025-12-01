import { ObjectId } from "mongodb";
import { ColdObservable } from "rxjs/internal/testing/ColdObservable";
import { Column, Entity, ObjectIdColumn } from "typeorm";

@Entity()
export class User {
@ObjectIdColumn()
id: ObjectId;
@Column()
nom: string;
@Column()
email: string;
@Column()
password: string;
@Column({ default: () => false })
active: boolean;
}