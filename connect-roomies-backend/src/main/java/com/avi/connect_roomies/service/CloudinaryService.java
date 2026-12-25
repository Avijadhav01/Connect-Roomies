package com.avi.connect_roomies.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.Map;

@Service
public class CloudinaryService {

    private final Cloudinary cloudinary;

    public CloudinaryService(Cloudinary cloudinary) {
        this.cloudinary = cloudinary;
    }

    // =========================
    // UPLOAD IMAGE
    // =========================
    public String uploadImage(MultipartFile file) {

        try {

            Map<?, ?> uploadResult = cloudinary.uploader().upload(
                    file.getBytes(),
                    ObjectUtils.asMap(
                            "folder", "rooms",
                            "resource_type", "image",
                            "transformation",
                            "c_limit,w_1200,h_1200,q_auto,f_jpg"
                    )
            );

            return uploadResult.get("secure_url").toString();

        } catch (Exception e) {

            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Image upload failed"
            );
        }
    }

    // =========================
    // DELETE IMAGE
    // =========================
    public void deleteImage(String imageUrl) {

        try {

            String publicId = extractPublicId(imageUrl);

            cloudinary.uploader().destroy(
                    publicId,
                    ObjectUtils.asMap("invalidate", true)
            );

        } catch (Exception e) {

            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Image deletion failed"
            );
        }
    }

    // =========================
    // EXTRACT PUBLIC ID
    // =========================
    private String extractPublicId(String imageUrl) {

        try {

            // Example:
            // https://res.cloudinary.com/demo/image/upload/v1234567890/rooms/abc123.jpg

            String uploadPart = "/upload/";

            int index = imageUrl.indexOf(uploadPart);

            if (index == -1) {
                throw new IllegalArgumentException("Invalid Cloudinary URL");
            }

            String path = imageUrl.substring(index + uploadPart.length());

            // Remove version if present (v1234567890/)
            if (path.startsWith("v")) {
                path = path.substring(path.indexOf("/") + 1);
            }

            // Remove extension
            return path.substring(0, path.lastIndexOf("."));

        } catch (Exception e) {

            throw new IllegalArgumentException(
                    "Invalid Cloudinary image URL"
            );
        }
    }
}