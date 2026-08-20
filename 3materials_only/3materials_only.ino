#include <Servo.h>

Servo deflector;


// ============================================================
// SERVO CONFIGURATION
// ============================================================

const int SERVO_PIN = 9;


// Initial position
const int INITIAL_ANGLE = 0;


// ============================================================
// FOUR MECHANICAL PARTS
// ============================================================
//
//        0°          45°          90°          135°         180°
//         |------------|------------|-------------|------------|
//        PART 1       PART 2       PART 3        PART 4
//        NONE         METAL        PAPER         PLASTIC
//
// Change these angles according to your actual mechanism.
// ============================================================

const int PART_1_ANGLE = 0;

const int PART_2_METAL = 45;

const int PART_3_PAPER = 90;

const int PART_4_PLASTIC = 135;


// ============================================================
// WAIT TIME
// ============================================================

// Time given for waste to fall into bin
const unsigned long SORT_DELAY = 1500;


// ============================================================
// SETUP
// ============================================================

void setup()
{
    Serial.begin(9600);

    deflector.attach(SERVO_PIN);

    // Always start at zero
    deflector.write(INITIAL_ANGLE);

    delay(1000);

    Serial.println("ARDUINO_READY");
}


// ============================================================
// MOVE SERVO
// ============================================================

void moveServo(int targetAngle)
{
    int currentAngle = deflector.read();

    if (targetAngle > currentAngle)
    {
        for (
            int angle = currentAngle;
            angle <= targetAngle;
            angle++
        )
        {
            deflector.write(angle);

            delay(10);
        }
    }

    else
    {
        for (
            int angle = currentAngle;
            angle >= targetAngle;
            angle--
        )
        {
            deflector.write(angle);

            delay(10);
        }
    }
}


// ============================================================
// RETURN TO INITIAL POSITION
// ============================================================

void returnToInitial()
{
    Serial.println("RETURNING_TO_ZERO");

    moveServo(INITIAL_ANGLE);

    delay(300);

    Serial.println("SERVO_ZERO");
}


// ============================================================
// METAL
// ============================================================

void sortMetal()
{
    Serial.println("METAL_DETECTED");

    Serial.println("MOVING_TO_PART_2");

    moveServo(PART_2_METAL);

    delay(SORT_DELAY);

    returnToInitial();
}


// ============================================================
// PAPER
// ============================================================

void sortPaper()
{
    Serial.println("PAPER_DETECTED");

    Serial.println("MOVING_TO_PART_3");

    moveServo(PART_3_PAPER);

    delay(SORT_DELAY);

    returnToInitial();
}


// ============================================================
// PLASTIC
// ============================================================

void sortPlastic()
{
    Serial.println("PLASTIC_DETECTED");

    Serial.println("MOVING_TO_PART_4");

    moveServo(PART_4_PLASTIC);

    delay(SORT_DELAY);

    returnToInitial();
}


// ============================================================
// NONE
// ============================================================

void noObject()
{
    Serial.println("NO_OBJECT");

    // Make absolutely sure servo is at zero
    returnToInitial();
}


// ============================================================
// MAIN LOOP
// ============================================================

void loop()
{
    if (Serial.available() > 0)
    {
        String material =
            Serial.readStringUntil('\n');

        material.trim();


        // ====================================================
        // NONE
        // ====================================================

        if (material == "NONE")
        {
            noObject();
        }


        // ====================================================
        // METAL
        // ====================================================

        else if (material == "METAL")
        {
            sortMetal();
        }


        // ====================================================
        // PAPER
        // ====================================================

        else if (material == "PAPER")
        {
            sortPaper();
        }


        // ====================================================
        // PLASTIC
        // ====================================================

        else if (material == "PLASTIC")
        {
            sortPlastic();
        }


        // ====================================================
        // RESET
        // ====================================================

        else if (material == "RESET")
        {
            returnToInitial();
        }


        // ====================================================
        // UNKNOWN
        // ====================================================

        else
        {
            Serial.print("UNKNOWN_COMMAND: ");

            Serial.println(material);

            returnToInitial();
        }
    }
}