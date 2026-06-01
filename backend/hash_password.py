import bcrypt

password = "123456"

stored_hash = "$2b$12$KpAlJ9MZXEW.Z85TTTGZLubL2B/gYc1fuKdqTas.P5HIrSNUhFbMe"

print(
    bcrypt.checkpw(
        password.encode(),
        stored_hash.encode()
    )
)