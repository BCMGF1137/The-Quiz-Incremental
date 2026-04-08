let gamePoints;

function Setup()
{
	gamePoints = 0;
	InterpretScore();
}

function PressButton()
{
	gamePoints++;
	InterpretScore();
}

function InterpretScore()
{
	document.getElementById("gamePoints").innerHTML = "Your current score is "
	+ gamePoints + " point" + (gamePoints == 1 ? "" : "s") + ".";
}