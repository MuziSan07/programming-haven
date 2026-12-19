from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from .database import get_db
from .models import User
from .security import decode_token_claims

bearer = HTTPBearer(auto_error=False)


def get_current_user(
    creds: HTTPAuthorizationCredentials | None = Depends(bearer),
    db: Session = Depends(get_db),
) -> User:
    claims = decode_token_claims(creds.credentials) if creds else None
    user = db.get(User, claims[0]) if claims else None
    if not user or claims[1] != (user.token_version or 0):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Not authenticated")
    if user.email_verified is False:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Please verify your email first")
    return user
