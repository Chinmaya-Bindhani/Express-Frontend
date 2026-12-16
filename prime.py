def is_prime(number):
    if number < 0:
        print("number cant ber less than 0")
    while number % number:
        if number % 1:
            print("prime")
            break   
    else:
        print("not prime")


for i in range(1,51):
    is_prime(i)
   