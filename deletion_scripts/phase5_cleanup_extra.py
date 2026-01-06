import os
import shutil

def delete_path(path):
    if os.path.exists(path):
        print(f"Deleting: {path}")
        try:
            if os.path.isdir(path):
                shutil.rmtree(path)
            else:
                os.remove(path)
            print(f"Deleted {path}")
        except Exception as e:
            print(f"Failed: {e}")
    else:
        print(f"Not found: {path}")

def main():
    print("Cleanup extra artifacts found during build check...")
    
    # 1. Accounts MFA (Not in plan but part of "MFA/2FA components" removal category)
    delete_path("packages/features/accounts/src/components/mfa")
    
    # 2. Remove broken imports from index.ts in accounts/mfa if any? 
    # folder deleted, so index gone.
    
    print("Extra cleanup done.")

if __name__ == "__main__":
    main()
