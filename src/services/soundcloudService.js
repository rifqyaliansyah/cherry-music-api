const axios = require('axios');
const soundcloudConfig = require('../config/soundcloud');

class SoundcloudService {
    constructor() {
        this.clientId = soundcloudConfig.clientId;
        this.baseURL = soundcloudConfig.apiBaseUrl;

        this.client = axios.create({
            baseURL: this.baseURL,
            timeout: 15000
        });
    }

    async search(query, type = 'tracks', limit = 20, offset = 0) {
        try {
            const response = await this.client.get('/search', {
                params: {
                    q: query,
                    client_id: this.clientId,
                    limit,
                    offset,
                    ...(type && { filter: type })
                }
            });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async getTrack(trackId) {
        try {
            const response = await this.client.get(`/tracks/${trackId}`, {
                params: { client_id: this.clientId }
            });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async getTrackStream(trackId) {
        try {
            const track = await this.getTrack(trackId);

            if (!track.media || !track.media.transcodings) {
                throw new Error('Stream not available');
            }

            const transcoding = track.media.transcodings.find(
                t => t.format.protocol === 'progressive'
            ) || track.media.transcodings[0];

            const streamResponse = await this.client.get(transcoding.url, {
                params: { client_id: this.clientId }
            });

            return streamResponse.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async getUser(userId) {
        try {
            const response = await this.client.get(`/users/${userId}`, {
                params: { client_id: this.clientId }
            });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async getUserTracks(userId, limit = 20, offset = 0) {
        try {
            const response = await this.client.get(`/users/${userId}/tracks`, {
                params: {
                    client_id: this.clientId,
                    limit,
                    offset
                }
            });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async getPlaylist(playlistId) {
        try {
            const response = await this.client.get(`/playlists/${playlistId}`, {
                params: { client_id: this.clientId }
            });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    handleError(error) {
        if (error.response) {
            return {
                status: error.response.status,
                message: error.response.data.message || 'Soundcloud API error',
                data: error.response.data
            };
        }
        return {
            status: 500,
            message: error.message || 'Internal server error'
        };
    }
}

module.exports = new SoundcloudService();