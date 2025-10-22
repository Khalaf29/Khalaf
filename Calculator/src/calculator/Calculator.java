package calculator;

import java.util.Scanner;

public class Calculator {
    
    // Basic arithmetic operations
    public double add(double a, double b) {
        return a + b;
    }
    
    public double subtract(double a, double b) {
        return a - b;
    }
    
    public double multiply(double a, double b) {
        return a * b;
    }
    
    public double divide(double a, double b) {
        if (b == 0) {
            throw new ArithmeticException("Cannot divide by zero!");
        }
        return a / b;
    }
    
    // Advanced operations
    public double power(double base, double exponent) {
        return Math.pow(base, exponent);
    }
    
    public double squareRoot(double a) {
        if (a < 0) {
            throw new ArithmeticException("Cannot calculate square root of negative number!");
        }
        return Math.sqrt(a);
    }
    
    public double modulo(double a, double b) {
        return a % b;
    }
    
    // Main method
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        Scanner scanner = new Scanner(System.in);
        boolean running = true;
        
        System.out.println("=================================");
        System.out.println("Welcome to the Calculator!");
        System.out.println("=================================");
        
        while (running) {
            System.out.println("\nChoose an operation:");
            System.out.println("1. Addition (+)");
            System.out.println("2. Subtraction (-)");
            System.out.println("3. Multiplication (*)");
            System.out.println("4. Division (/)");
            System.out.println("5. Power (^)");
            System.out.println("6. Square Root (√)");
            System.out.println("7. Modulo (%)");
            System.out.println("8. Exit");
            System.out.print("\nEnter your choice (1-8): ");
            
            try {
                int choice = scanner.nextInt();
                double num1, num2, result;
                
                switch (choice) {
                    case 1:
                        System.out.print("Enter first number: ");
                        num1 = scanner.nextDouble();
                        System.out.print("Enter second number: ");
                        num2 = scanner.nextDouble();
                        result = calc.add(num1, num2);
                        System.out.println("\nResult: " + num1 + " + " + num2 + " = " + result);
                        break;
                        
                    case 2:
                        System.out.print("Enter first number: ");
                        num1 = scanner.nextDouble();
                        System.out.print("Enter second number: ");
                        num2 = scanner.nextDouble();
                        result = calc.subtract(num1, num2);
                        System.out.println("\nResult: " + num1 + " - " + num2 + " = " + result);
                        break;
                        
                    case 3:
                        System.out.print("Enter first number: ");
                        num1 = scanner.nextDouble();
                        System.out.print("Enter second number: ");
                        num2 = scanner.nextDouble();
                        result = calc.multiply(num1, num2);
                        System.out.println("\nResult: " + num1 + " * " + num2 + " = " + result);
                        break;
                        
                    case 4:
                        System.out.print("Enter first number: ");
                        num1 = scanner.nextDouble();
                        System.out.print("Enter second number: ");
                        num2 = scanner.nextDouble();
                        result = calc.divide(num1, num2);
                        System.out.println("\nResult: " + num1 + " / " + num2 + " = " + result);
                        break;
                        
                    case 5:
                        System.out.print("Enter base: ");
                        num1 = scanner.nextDouble();
                        System.out.print("Enter exponent: ");
                        num2 = scanner.nextDouble();
                        result = calc.power(num1, num2);
                        System.out.println("\nResult: " + num1 + " ^ " + num2 + " = " + result);
                        break;
                        
                    case 6:
                        System.out.print("Enter number: ");
                        num1 = scanner.nextDouble();
                        result = calc.squareRoot(num1);
                        System.out.println("\nResult: √" + num1 + " = " + result);
                        break;
                        
                    case 7:
                        System.out.print("Enter first number: ");
                        num1 = scanner.nextDouble();
                        System.out.print("Enter second number: ");
                        num2 = scanner.nextDouble();
                        result = calc.modulo(num1, num2);
                        System.out.println("\nResult: " + num1 + " % " + num2 + " = " + result);
                        break;
                        
                    case 8:
                        running = false;
                        System.out.println("\nThank you for using the Calculator!");
                        break;
                        
                    default:
                        System.out.println("\nInvalid choice! Please select 1-8.");
                }
                
            } catch (ArithmeticException e) {
                System.out.println("\nError: " + e.getMessage());
            } catch (Exception e) {
                System.out.println("\nInvalid input! Please enter a valid number.");
                scanner.nextLine(); // Clear the buffer
            }
        }
        
        scanner.close();
    }
}