function Shape() {
    if (this.constructor === Shape) {
    throw " Cannot create object directly from Shape Use Rectangle||Square.";
    }
}

function Rectangle(width, height) {
    Shape.call(this);
    this.width = width;
    this.height = height;
    
    if (Rectangle.instance) {
        return Rectangle.instance;
    }
    Rectangle.count++;
    Rectangle.instance = this;
}
Rectangle.prototype = Object.create(Shape.prototype)
Rectangle.prototype.constructor = Rectangle;

Rectangle.prototype.calArea = function(width, height) {
    return this.width * this.height
}

Rectangle.prototype.calPerimeter = function() {
    return 2 * (this.width + this.height)
}

Rectangle.prototype.toString = function() {
    return `Rectangle: Width: ${this.width}, Height: ${this.height}, Area: ${this.calArea()}, Perimeter: ${this.calPerimeter()}`;
}

Rectangle.count = 0;
Rectangle.getCount = function() {
    return Rectangle.count;
};

function Square(side) {

    if (Square.instance) {
        return Square.instance;
    }
    Square.instance = this;
    Rectangle.call(this, side , side);
}
Square.prototype = Object.create(Rectangle.prototype);
Square.prototype.constructor = Square;

Square.prototype.toString = function () {
    return `Square  Side: ${this.width}, Area: ${this.calArea()}, Perimeter: ${this.calPerimeter()}`;
};

var r1 = new Rectangle(5, 7);
var r2 = new Rectangle(10, 20);

var s1 = new Square(6);
var s2 = new Square(9);

console.log(r1.toString());
console.log(r2.toString()); 
console.log(s1.toString());
console.log(s2.toString()); 

console.log("Total Rectangles Created:", Rectangle.getCount());