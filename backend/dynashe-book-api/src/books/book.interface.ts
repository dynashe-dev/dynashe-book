// FIX: Changed from class to interface - interfaces are more appropriate for defining data structures
// and don't create runtime overhead (interfaces are erased after compilation)
export interface Book {

    id: string;
    title: string;
    author: string;
    genre: string;
    year: number;
    available: boolean;
    
}