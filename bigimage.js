var mydivbigimj;

//  גילוי התמונה הגדולה 

function ShowBig(Obj) {
    //אובייקט התמונה שנלחצה - Obj
    mydivbigimj = document.querySelector('#divbigimj');   // X שמכיל את התמונה ואת ה div ה 
    var mybigimg = document.querySelector('#bigimj');
    mybigimg.src = Obj.getAttribute('src');  /*העתקת קובץ המקור מהתמונה שנלחצה*/
    mydivbigimj.style.display = "inline"; /* X + הצגת האלמנט שמכיל תמונה */

}

//  הסתרת התמונה הגדולה

function HideBigImj() {
    mydivbigimj.style.display = "none";  /* X + הסתרת האלמנט שמכיל תמונה */
}