import time
import random
import cake 

print("🎂🎉 Welcome to the Annoying Birthday Cake Program 🎉🎂")
print("Good luck turning it off... 😈\n")

# Annoying loop
while True:
  print("\n🎂 🎶 Happy Birthday to You! 🎶 🎂")
  print("🎂 🎶 Happy Birthday to You! 🎶 🎂")
  print("🎂 🎶 Happy Birthday, dear! 🎶 🎂")
  print("🎂 🎶 Happy Birthday to YOUUUU! 🎶 🎂")

  # Random cake ASCII
  cakes = [
      "   ,,,,,   \n   |||||   \n  =======  \n  |     |  \n  '-----'",
      "   🎂🎂🎂   \n   🎂🎂🎂   \n   🎂🎂🎂   ",
      "   🍰🍰🍰   \n   🍰🍰🍰   \n   🍰🍰🍰   "
  ]  
  print(random.choice(cakes))

  time.sleep(2)  # keeps repeating every 2 seconds

  # Secret exit trick
  answer = input("Type the secret word to blow out the candles 🔥: ").strip().lower()
  if answer == "cake":
    print("🎂🎉 You blew out the candles! 🎉🎂")
    break
  else:
    print("😈 Wrong word! Try again! 😈")