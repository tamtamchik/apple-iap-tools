import type { RetentionMessaging } from '@tamtamchik/app-store-server-types'

import { AppleClient, buildQuery, pathSegment, ServiceEnvironment } from '../client'

export class Service extends AppleClient {
  /**
   * Select a fallback message for a product and locale.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/configure-default-message
   * @version 1.0+
   */
  async configureDefaultMessage(
    productId: string,
    locale: string,
    body: RetentionMessaging.DefaultConfigurationRequest,
  ): Promise<void> {
    return this.request<void>(
      'PUT',
      `inApps/v1/messaging/default/${pathSegment(productId)}/${pathSegment(locale)}`,
      body,
      'empty',
    )
  }

  /**
   * Set the URL that receives real-time requests from Apple.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/configure-realtime-url
   * @version 1.4+
   */
  async configureRealtimeUrl(body: RetentionMessaging.RealtimeUrlRequest): Promise<void> {
    return this.request<void>('PUT', 'inApps/v1/messaging/realtime/url', body, 'empty')
  }

  /**
   * Remove the fallback message for a product and locale.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/delete-default-message
   * @version 1.0+
   */
  async deleteDefaultMessage(productId: string, locale: string): Promise<void> {
    return this.request<void>(
      'DELETE',
      `inApps/v1/messaging/default/${pathSegment(productId)}/${pathSegment(locale)}`,
      undefined,
      'empty',
    )
  }

  /**
   * Remove an image by its identifier.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/delete-image
   * @version 1.0+
   */
  async deleteImage(imageIdentifier: string): Promise<void> {
    return this.request<void>(
      'DELETE',
      `inApps/v1/messaging/image/${pathSegment(imageIdentifier)}`,
      undefined,
      'empty',
    )
  }

  /**
   * Remove a message by its identifier.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/delete-message
   * @version 1.0+
   */
  async deleteMessage(messageIdentifier: string): Promise<void> {
    return this.request<void>(
      'DELETE',
      `inApps/v1/messaging/message/${pathSegment(messageIdentifier)}`,
      undefined,
      'empty',
    )
  }

  /**
   * Remove the URL for real-time requests.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/delete-realtime-url
   * @version 1.4+
   */
  async deleteRealtimeUrl(): Promise<void> {
    return this.request<void>('DELETE', 'inApps/v1/messaging/realtime/url', undefined, 'empty')
  }

  /**
   * Get the fallback message for a product and locale.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/get-default-message
   * @version 1.4+
   */
  async getDefaultMessage(
    productId: string,
    locale: string,
  ): Promise<RetentionMessaging.DefaultConfigurationResponse> {
    return this.request<RetentionMessaging.DefaultConfigurationResponse>(
      'GET',
      `inApps/v1/messaging/default/${pathSegment(productId)}/${pathSegment(locale)}`,
    )
  }

  /**
   * List image identifiers, sizes and review states.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/get-image-list
   * @version 1.0+
   */
  async getImageList(): Promise<RetentionMessaging.GetImageListResponse> {
    return this.request<RetentionMessaging.GetImageListResponse>(
      'GET',
      'inApps/v1/messaging/image/list',
    )
  }

  /**
   * List message identifiers and review states.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/get-message-list
   * @version 1.0+
   */
  async getMessageList(): Promise<RetentionMessaging.GetMessageListResponse> {
    return this.request<RetentionMessaging.GetMessageListResponse>(
      'GET',
      'inApps/v1/messaging/message/list',
    )
  }

  /**
   * This method is available only in the sandbox.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/get-performance-test-results
   * @version 1.3+
   */
  async getPerformanceTestResults(
    requestId: string,
  ): Promise<RetentionMessaging.PerformanceTestResultResponse> {
    if (this.environment !== ServiceEnvironment.Sandbox)
      throw new Error('Performance tests require the sandbox.')
    return this.request<RetentionMessaging.PerformanceTestResultResponse>(
      'GET',
      `inApps/v1/messaging/performanceTest/result/${pathSegment(requestId)}`,
    )
  }

  /**
   * Read the URL that receives real-time requests.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/get-realtime-url
   * @version 1.4+
   */
  async getRealtimeUrl(): Promise<RetentionMessaging.RealtimeUrlResponse> {
    return this.request<RetentionMessaging.RealtimeUrlResponse>(
      'GET',
      'inApps/v1/messaging/realtime/url',
    )
  }

  /**
   * This method is available only in the sandbox.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/initiate-performance-test
   * @version 1.3+
   */
  async initiatePerformanceTest(
    body: RetentionMessaging.PerformanceTestRequest,
  ): Promise<RetentionMessaging.PerformanceTestResponse> {
    if (this.environment !== ServiceEnvironment.Sandbox)
      throw new Error('Performance tests require the sandbox.')
    return this.request<RetentionMessaging.PerformanceTestResponse>(
      'POST',
      'inApps/v1/messaging/performanceTest',
      body,
    )
  }

  /**
   * Upload PNG bytes. Use a new image identifier for each image.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/upload-image
   * @version 1.0+
   */
  async uploadImage(
    imageIdentifier: string,
    body: Uint8Array,
    imageSize?: RetentionMessaging.imageSize,
  ): Promise<void> {
    if (!ArrayBuffer.isView(body)) throw new TypeError('Expected a Uint8Array with the PNG bytes.')
    return this.request<void>(
      'PUT',
      `inApps/v1/messaging/image/${pathSegment(imageIdentifier)}${buildQuery({ imageSize })}`,
      body,
      'empty',
    )
  }

  /**
   * Submit a retention message for review.
   *
   * @link https://developer.apple.com/documentation/retentionmessaging/upload-message
   * @version 1.0+
   */
  async uploadMessage(
    messageIdentifier: string,
    body: RetentionMessaging.UploadMessageRequestBody,
  ): Promise<void> {
    return this.request<void>(
      'PUT',
      `inApps/v1/messaging/message/${pathSegment(messageIdentifier)}`,
      body,
      'empty',
    )
  }
}
