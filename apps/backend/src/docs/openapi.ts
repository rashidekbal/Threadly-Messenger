const errorResponse = (description: string) => ({
  description,
  content: {
    "application/json": {
      schema: { $ref: "#/components/schemas/ErrorResponse" },
    },
  },
});

const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Threadly Messenger API",
    version: "1.0.0",
    description:
      "REST API for Threadly Messenger backend (email OTP registration, onboarding, email OTP login, and session-based token invalidation).",
  },
  servers: [
    {
      url: "http://localhost:8000",
      description: "Local development server",
    },
  ],
  tags: [
    {
      name: "Auth",
      description: "Registration, onboarding, login, and logout endpoints",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description:
          "Completed auth JWT (`isRegistrationToken: false`) containing an active `sessionId` validated against Redis/MySQL.",
      },
      registrationTokenAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description:
          "Temporary 1h registration JWT (`isRegistrationToken: true`) issued after OTP verification while `registrationState` is `PENDING`.",
      },
    },
    schemas: {
      RegistrationState: {
        type: "string",
        enum: ["PENDING", "COMPLETED"],
      },
      SuccessResponse: {
        type: "object",
        required: ["message"],
        properties: {
          message: { type: "string", example: "success" },
        },
      },
      LoginResponse: {
        type: "object",
        required: [
          "customerId",
          "profile",
          "username",
          "userid",
          "token",
          "registrationState",
        ],
        properties: {
          customerId: {
            type: "string",
            example: "01941234-5678-7abc-8def-1234567890ab",
          },
          profile: {
            type: "string",
            nullable: true,
            example: "https://res.cloudinary.com/demo/image/upload/avatar.jpg",
          },
          username: { type: "string", nullable: true, example: "Alex" },
          userid: { type: "string", nullable: true, example: "Alex_223" },
          token: { type: "string", example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." },
          registrationState: { $ref: "#/components/schemas/RegistrationState" },
        },
      },
      ProfileUpdateResponse: {
        type: "object",
        required: ["message", "url"],
        properties: {
          message: { type: "string", example: "success" },
          url: {
            type: "string",
            example: "https://res.cloudinary.com/demo/image/upload/avatar.jpg",
          },
        },
      },
      UserIdAvailabilityResponse: {
        type: "object",
        required: ["message", "available"],
        properties: {
          message: { type: "string", example: "userid is available" },
          available: { type: "boolean", example: true },
        },
      },
      ErrorResponse: {
        type: "object",
        required: ["error"],
        properties: {
          error: {
            type: "object",
            required: ["code", "message"],
            properties: {
              code: { type: "string", example: "BAD_REQUEST" },
              message: {
                type: "string",
                example: "please provide a valid email address",
              },
              details: {
                type: "array",
                items: {},
                example: ["email"],
              },
              stack: {
                type: "string",
                description: "Included only when NODE_ENV=development",
              },
            },
          },
        },
      },
    },
  },
  paths: {
    "/api/v1/auth/register/otp": {
      post: {
        tags: ["Auth"],
        summary: "Send registration OTP to email",
        description:
          "Checks that the email is valid and not already registered, enforces OTP rate limits (max 3 per 5m window, 60s cooldown), and sends a 6-digit OTP.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email"],
                properties: {
                  email: {
                    type: "string",
                    format: "email",
                    example: "alex@example.com",
                  },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "OTP sent successfully",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/SuccessResponse" },
              },
            },
          },
          "400": errorResponse("Missing or invalid email"),
          "409": errorResponse("User already exists"),
          "429": errorResponse("OTP rate limit exceeded"),
          "500": errorResponse("Failed to send OTP"),
        },
      },
    },
    "/api/v1/auth/register/validateOtp": {
      post: {
        tags: ["Auth"],
        summary: "Verify registration OTP and create pending user",
        description:
          "Validates the 6-digit OTP, creates `user` and `auth` records with `registrationState: PENDING`, and returns a 1h registration token (`isRegistrationToken: true`).",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "otp"],
                properties: {
                  email: {
                    type: "string",
                    format: "email",
                    example: "alex@example.com",
                  },
                  otp: {
                    type: "string",
                    pattern: "^\\d{6}$",
                    example: "123456",
                  },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Pending user created and registration token issued",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/LoginResponse" },
              },
            },
          },
          "400": errorResponse("Missing or invalid email / OTP"),
          "401": errorResponse("Incorrect OTP"),
          "409": errorResponse("User already exists"),
        },
      },
    },
    "/api/v1/auth/register/uploadProfile": {
      post: {
        tags: ["Auth"],
        summary: "Upload profile picture during onboarding",
        security: [{ registrationTokenAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                required: ["profile"],
                properties: {
                  profile: {
                    type: "string",
                    format: "binary",
                    description: "Profile image file",
                  },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Profile picture uploaded and saved",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProfileUpdateResponse" },
              },
            },
          },
          "400": errorResponse("Profile picture file missing"),
          "401": errorResponse("Missing, invalid, or expired registration token"),
          "500": errorResponse("Unable to upload profile picture"),
        },
      },
    },
    "/api/v1/auth/register/checkUidAvailability": {
      post: {
        tags: ["Auth"],
        summary: "Check if a public @userid is valid and available",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["userid"],
                properties: {
                  userid: {
                    type: "string",
                    example: "Alex_223",
                  },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "User ID is available",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/UserIdAvailabilityResponse",
                },
              },
            },
          },
          "400": errorResponse("Missing or invalid userid format"),
          "409": errorResponse("User ID is already taken"),
        },
      },
    },
    "/api/v1/auth/register/completeRegistration": {
      post: {
        tags: ["Auth"],
        summary: "Complete onboarding with display name and @userid",
        description:
          "Sets `username` and unique `userid`, marks `registrationState: COMPLETED`, creates a persisted `sessionId` (DB + Redis), and returns a permanent auth token (`isRegistrationToken: false`).",
        security: [{ registrationTokenAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["username", "userid"],
                properties: {
                  username: { type: "string", example: "Alex" },
                  userid: { type: "string", example: "Alex_223" },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Onboarding completed and auth token issued",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/LoginResponse" },
              },
            },
          },
          "400": errorResponse("Missing or invalid username / userid"),
          "401": errorResponse("Missing, invalid, or expired registration token"),
          "409": errorResponse("User ID is already taken"),
        },
      },
    },
    "/api/v1/auth/login/otp": {
      post: {
        tags: ["Auth"],
        summary: "Send login OTP to existing user email",
        description:
          "Ensures the email belongs to an existing user, enforces OTP rate limits, and sends a 6-digit login OTP.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email"],
                properties: {
                  email: {
                    type: "string",
                    format: "email",
                    example: "alex@example.com",
                  },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Login OTP sent successfully",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/SuccessResponse" },
              },
            },
          },
          "400": errorResponse("Missing or invalid email"),
          "404": errorResponse("User not found"),
          "429": errorResponse("OTP rate limit exceeded"),
          "500": errorResponse("Failed to send OTP"),
        },
      },
    },
    "/api/v1/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Verify login OTP and issue token",
        description:
          "For `COMPLETED` accounts, rotates `auth.sessionId` (invalidating previous tokens), caches it in Redis, and issues an auth JWT. For `PENDING` accounts, issues a 1h registration token to resume onboarding.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "otp"],
                properties: {
                  email: {
                    type: "string",
                    format: "email",
                    example: "alex@example.com",
                  },
                  otp: {
                    type: "string",
                    pattern: "^\\d{6}$",
                    example: "123456",
                  },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Login succeeded",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/LoginResponse" },
              },
            },
          },
          "400": errorResponse("Missing or invalid email / OTP"),
          "401": errorResponse("Incorrect OTP"),
          "404": errorResponse("User not found"),
        },
      },
    },
    "/api/v1/auth/logout": {
      post: {
        tags: ["Auth"],
        summary: "Invalidate the current session and log out",
        description:
          "Clears `auth.sessionId` in MySQL and deletes `UserSession:{customerId}` from Redis, immediately revoking the active auth token.",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": {
            description: "Logged out successfully",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/SuccessResponse" },
              },
            },
          },
          "401": errorResponse("Missing, invalid, expired, or revoked auth token"),
        },
      },
    },
  },
};

export default openApiSpec;
