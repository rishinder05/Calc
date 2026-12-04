function Append(x)
{
    document.getElementById('display').value+=x;
}
function Clear()
{
    document.getElementById('display').value="";
}
function Answer()
{
    var expr=document.getElementById('display').value;
    document.getElementById('display').value=eval(expr);
}