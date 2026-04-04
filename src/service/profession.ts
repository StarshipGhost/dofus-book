import axios from 'axios';
const API_BASE_URL = 'http://localhost:3001/professions';


export type Ingredient = {id : string, name : string, quantity : number, img : string};
export type Craft = {id : string, name : string, level : number, craftXpRatio : number, img : string, ingredients : Ingredient[]};
export type Profession = {id : string, name : string, total : number,  recipes : Craft[]};
export type Token = { kind: string, value: number, content: string} 
export type DropdownFormProps<T extends string | number> = {label: string, collection : T[], currentValue: T, onValueChangeHandler: (next: T) => void} ;
export type InputFormProps<T extends number | boolean> = {label: string, currentValue: T, onValueChangeHandler: (value: React.ChangeEvent<HTMLInputElement>) => void}
export type FormProps = {professionForm : DropdownFormProps<string> , coefficientXPForm: DropdownFormProps<number>, levelForm: InputFormProps<number>, xpForm: InputFormProps<number>, bonusForm: InputFormProps<boolean>}

const getProfessions = () : Promise<Profession[]> => {
    const request = axios.get(API_BASE_URL)
    return request.then(response => {
        return response.data;
    })
}

export default {getProfessions};