//type alliases
type StringOrNum = string | number;
type objWithName ={ name: string, uid: StringOrNum };

const logDetials = (uid: string | number, item: string) => {
    console.log(`${item} has a uid of ${uid}`);
}

const greet = ( user: {name: string, uid: string | number}) => {
    
}
