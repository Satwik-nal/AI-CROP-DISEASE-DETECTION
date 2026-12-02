class ArrayCopyDemo {
public static void main(String[] args) {
char[] word = { 'c', 'a', 't' };
String s = new String(word);
word[0] = 'b'; // change the array afterwards
System.out.println("Array : " + new String(word));
System.out.println("String : " + s); // the String keeps its own copy
String sb = new String("From StringBuffer");
String sbl = new String("From StringBuilder");
System.out.println(new String(sb));
System.out.println(new String(sbl));
}
}