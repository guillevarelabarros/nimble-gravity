/**
 * Utility function to parse API error responses
 * The API returns descriptive error messages in the response body
 * 
 * @param {Response} response - Fetch API response object
 * @returns {Promise<Error>} Error with descriptive message
 */
export async function parseApiError(response) {
  let errorMessage = `Error: ${response.status}`

  try {
    // Try to parse JSON error response
    const errorData = await response.json()
    
    // Check for common error message fields
    if (errorData.message) {
      errorMessage = errorData.message
    } else if (errorData.error) {
      errorMessage = errorData.error
    } else if (typeof errorData === 'string') {
      errorMessage = errorData
    } else {
      // If we got JSON but no recognizable error field, include status
      errorMessage = `${response.status} ${response.statusText || 'Error'}`
    }
  } catch {
    // Response is not JSON or parsing failed
    // Try to get text response
    try {
      const text = await response.text()
      if (text) {
        errorMessage = text.substring(0, 200) // Limit length
      } else {
        errorMessage = `${response.status} ${response.statusText || 'Unknown error'}`
      }
    } catch {
      // If all else fails, use status code
      errorMessage = `${response.status} ${response.statusText || 'Unknown error'}`
    }
  }

  return new Error(errorMessage)
}

/**
 * Validates if a string is a valid GitHub repository URL
 * 
 * @param {string} url - URL to validate
 * @returns {boolean} True if valid GitHub URL
 */
export function isValidGitHubUrl(url) {
  if (!url || typeof url !== 'string') return false
  
  const trimmedUrl = url.trim()
  
  // Match GitHub URLs (https, http, or git protocol)
  // Patterns: https://github.com/user/repo or https://github.com/user/repo.git
  const githubPattern = /^(https?:\/\/)?(www\.)?github\.com\/[\w-]+\/[\w.-]+(\.git)?$/i
  
  return githubPattern.test(trimmedUrl)
}

/**
 * Handles network errors with user-friendly messages
 * 
 * @param {Error} error - Original error from fetch
 * @returns {string} User-friendly error message
 */
export function getNetworkErrorMessage(error) {
  if (error.message.includes('Failed to fetch')) {
    return 'Network error. Please check your internet connection and try again.'
  }
  
  if (error.message.includes('NetworkError')) {
    return 'Unable to connect to the server. Please try again later.'
  }
  
  return error.message
}
