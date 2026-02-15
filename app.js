const COLORS = ['green', 'red', 'blue', 'yellow'];
let index = 0;

function handleMonsterClick(e) {
    index = (index + 1) % COLORS.length;
    e.target.style.backgroundColor = COLORS[index];
}

function initMonster() {
    const monster = document.querySelector('.monster');
    if (!monster) return false;
    monster.addEventListener('click', handleMonsterClick);
    return true;
}

document.addEventListener('DOMContentLoaded', function() {
    initMonster();
});
