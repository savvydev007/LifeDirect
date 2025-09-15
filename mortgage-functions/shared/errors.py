class UnauthorizedError(Exception):
    """
    Exception raised for unauthorized access (e.g., missing or invalid token).
    """
    def __init__(self, message="Unauthorized access."):
        super().__init__(message)


class ForbiddenError(Exception):
    """
    Exception raised for forbidden access (e.g., user lacks required permissions).
    """
    def __init__(self, message="Access forbidden."):
        super().__init__(message)


class BadRequestError(Exception):
    """
    Exception raised for bad requests (e.g., invalid input data).
    """
    def __init__(self, message="Bad request."):
        super().__init__(message)


class InternalServerError(Exception):
    """
    Exception raised for internal server errors.
    """
    def __init__(self, message="Internal server error."):
        super().__init__(message)

class CustomError(Exception):
    """Base class for custom errors."""
    pass

class DatabaseError(CustomError):
    """Raised when database operations fail."""
    pass

class BlobStorageError(CustomError):
    """Raised when Blob Storage operations fail."""
    pass
