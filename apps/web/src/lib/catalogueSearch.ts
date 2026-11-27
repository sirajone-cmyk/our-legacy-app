import {LIBRARY_BOOKS,type BookEntry,type CategoryId} from '../data/libraryData';
export function matchesCategory(book:BookEntry,category:CategoryId|'all'):boolean { return category==='all'||book.categoryId===category||(book.roles??[]).includes(category); }
function normalise(value:string):string {return value.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[ʿʾ’‘']/g,'').trim();}
export function filterCatalogue(category:CategoryId|'all',query='',books:readonly BookEntry[]=LIBRARY_BOOKS):BookEntry[] {
 const q=normalise(query);return books.filter(book=>matchesCategory(book,category)&&(!q||[book.title,book.subtitle,book.seriesName,book.author,book.description].some(value=>value&&normalise(value).includes(q))));
}
