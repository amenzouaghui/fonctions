function inverser(ch){
    return ch.split("").reverse().join("")
}
function compte(ch){
    return ch.length
}


function majuscule(ch){
    ch=ch.trim();
    t=ch.split(" ")
    for(i in t){
        t[i]=t[i][0].toUpperCase()+t[i].substring(1);
    }
    ch=t.join(" ")
    return ch
}


function max(t){
    let max=t[0]
    for(i=1;i<t.length;i++){
        if(t[i]>max){
            max=t[i]
        }
    }
    return max;
}
function min(t){
    let min=t[0]
    for(i=1;i<t.length;i++){
        if(t[i]<min){
            min=t[i]
        }
    }
    return min;
}
function somme(t){
    let s=t[0]
    for(i=1;i<t.length;i++){
       s+=t[i]
    }
    return s;
}

function filterArray(tab, condition) {
    let resultat = [];
    for (let i = 0; i < tab.length; i++) {
        if (condition(tab[i])) {
            resultat.push(tab[i]);
        }
    }
    return resultat;
}


let nombres = [1, 2, 3, 4, 5, 6];
let pairs = filterArray(nombres, function(x) { return x % 2 === 0; });
 

function fac(n){
    if(n<=1){
        return 1
    }
    else{
        return n*fact(n-1)
    }
}
function premier(n){
    i=2
    console.log(parseInt(n/2))
    while(i<=parseInt(n/2) && n%i!=0){
        i++;
    }
    return i==parseInt(n/2)+1
}

function fibonacciRec(n) {
    if (n === 0) return 0;
    if (n === 1) return 1;
    return fibonacciRec(n - 1) + fibonacciRec(n - 2);
}
