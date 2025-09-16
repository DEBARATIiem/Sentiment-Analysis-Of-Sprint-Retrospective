import React, { useState } from 'react';
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const Input = styled('input')({
  display: 'none',
});

const Form = () => {
  const [audioUrl, setAudioUrl] = useState(null);

  const handleAudioUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append("upload_preset", "sentiment_project"); 
    try {
      const response = await fetch(
        'https://api.cloudinary.com/v1_1/dasxbjyhd/video/upload', 
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await response.json();
      setAudioUrl(data.secure_url);
      console.log(data.secure_url);

      await fetch(
        "http://localhost:8000/api/audio", 
        {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ audioUrl: data.secure_url })
        });
      
    } catch (error) {
      console.error('Error uploading audio:', error);
    }
  };

  return (
    <div>
      <label htmlFor="audio-upload">
        <Input
          accept="audio/*"
          id="audio-upload"
          type="file"
          onChange={handleAudioUpload}
        />
        <Button variant="contained" component="span" startIcon={<CloudUploadIcon />}>
          Upload Audio
        </Button>
      </label>

      {audioUrl && (
        <audio controls style={{ marginTop: '16px' }}>
          <source src={audioUrl} type="audio/mpeg" />
        </audio>
      )}
    </div>
  );
};

export default Form;
