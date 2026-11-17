
// SETS
function myset() {
    var collection = [];

    this.has = function (elemenet) {
        return (collection.indexOf(elemenet) !== -1)
    };

    this.values = function () {
        return collection
    };

    this.add = function (elemenet) {
        if (!this.has(elemenet)) {
            collection.push(elemenet);
            return true
        }
        return false
    };

    this.remove = function (elemenet) {
        if (this.has(elemenet)) {
            var index = collection.indexOf(elemenet);
            collection.splice(index, 1)
            return true
        }
        return false
    };

    this.size = function () {
        return collection.length
    };

    this.union = function (otherSet) {
        var unionSet = new myset();
        var firstSet = this.values();
        var secondSet = otherSet.values()

        firstSet.forEach(function (e) {
            unionSet.add(e);
        });

        secondSet.forEach(function (e) {
            unionSet.add(e)
        })
        return unionSet;
    };


    this.intersection = function (otherSet) {
        var intersectionSet = new myset();
        var firstSet = this.values();
        firstSet.forEach(function (e) {
            if (otherSet.has(e)) {
                intersectionSet.add(e)
            }
        })
        return intersectionSet;
    };

    this.difference = function (otherSet) {

        var differenceSet = new myset();
        var firstSet = this.values();
        firstSet.forEach(function (e) {
            if (!otherSet.has(e)) {
                differenceSet.add(e)
            }
        })
        return differenceSet;
    }

    this.subset = function (otherSet) {
        var firstSet = this.values();
        return firstSet.every(function (value) {
            return otherSet.has(value)
        });
    };
}
var setA = new myset();
var setB = new myset();

setA.add("a")
setB.add("b")
setB.add("c")
setB.add("d")
setB.add("e")
console.log(setA.subset(setB));



// Map

const map = new Map();


