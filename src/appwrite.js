import { Client, Databases, ID, Query } from "appwrite";

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID;

const client =  new Client()

.setEndpoint('https://fra.cloud.appwrite.io/v1')
.setProject(PROJECT_ID)


const database = new Databases(client);



export const updateSearchCount = async (search, movie) => {
    //1. Use appwrite SDK  to check if the search term exists in the database
    try {
        const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [Query.equal("search",search)])

    //2. If it does, update the count by 1 
        if (result.documents.length > 0){
            const doc = result.documents[0];

            await database.updateDocument(DATABASE_ID, COLLECTION_ID, doc.$id, {
                count: doc.count + 1,
            })
    //3. If it doesn't, create a new document with count set to 1            

        } else {
            await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
                search: search,
                count: 1,
                movie: movie,
                poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            });
        }
           } catch(error){
        console.error(error);
    }
    console.log(PROJECT_ID, DATABASE_ID, COLLECTION_ID); 
}