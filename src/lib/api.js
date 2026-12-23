/** Only explicitly public error messages may reach the browser. */
export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export async function respond(action, status = 200) {
  const headers = { 'Cache-Control': 'private, no-store' };
  try {
    return Response.json(await action(), { status, headers });
  } catch (error) {
    let failure = error;
    if (error?.name === 'ValidationError' || error?.name === 'CastError') {
      failure = new ApiError(400, 'Check the submitted details and try again.');
    } else if (error?.code === 11000) {
      failure = new ApiError(409, 'An account already exists. Please sign in.');
    } else if (!(error instanceof ApiError)) {
      // Never expose request data, database errors or connection details.
      failure = new ApiError(500, 'Could not complete your request. Please try again.');
    }
    return Response.json({ message: failure.message }, { status: failure.status, headers });
  }
}

export function requireRecord(record) {
  if (!record) throw new ApiError(404, 'Record not found.');
  return record;
}
