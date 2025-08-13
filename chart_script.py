import plotly.graph_objects as go
import plotly.express as px
import numpy as np
import json

# Define the architecture components with positions for network layout
components = {
    # Client Side - positioned on the left
    "HTML/CSS/JS": {"x": 1, "y": 3, "category": "Client Side"},
    "WebRTC": {"x": 1, "y": 2, "category": "Client Side"},
    "Geolocation": {"x": 1, "y": 1, "category": "Client Side"},
    "File API": {"x": 1, "y": 0, "category": "Client Side"},
    
    # Server Side - positioned in the middle
    "Node.js": {"x": 3, "y": 3, "category": "Server Side"},
    "Express.js": {"x": 3, "y": 2, "category": "Server Side"},
    "Socket.io": {"x": 3, "y": 1, "category": "Server Side"},
    "HTTP Server": {"x": 3, "y": 0, "category": "Server Side"},
    
    # External Services - positioned on the right
    "STUN/TURN": {"x": 5, "y": 2, "category": "External"},
    "Map Services": {"x": 5, "y": 1, "category": "External"}
}

# Define connections between components
connections = [
    ("HTML/CSS/JS", "Express.js"),
    ("HTML/CSS/JS", "Socket.io"),
    ("WebRTC", "STUN/TURN"),
    ("Geolocation", "Map Services"),
    ("Geolocation", "Socket.io"),
    ("File API", "Socket.io"),
    ("Node.js", "Express.js"),
    ("Node.js", "Socket.io"),
    ("Express.js", "HTTP Server"),
    ("Socket.io", "HTTP Server")
]

# Create figure
fig = go.Figure()

# Define colors for each category
category_colors = {
    "Client Side": "#1FB8CD",  # Strong cyan
    "Server Side": "#DB4545",  # Bright red
    "External": "#2E8B57"      # Sea green
}

# Add connection lines first (so they appear behind nodes)
for conn in connections:
    from_comp, to_comp = conn
    if from_comp in components and to_comp in components:
        fig.add_trace(go.Scatter(
            x=[components[from_comp]["x"], components[to_comp]["x"]],
            y=[components[from_comp]["y"], components[to_comp]["y"]],
            mode='lines',
            line=dict(color='#5D878F', width=2, dash='solid'),
            showlegend=False,
            hoverinfo='skip'
        ))

# Add nodes for each component
for category in ["Client Side", "Server Side", "External"]:
    x_coords = []
    y_coords = []
    text_labels = []
    hover_text = []
    
    for comp_name, comp_data in components.items():
        if comp_data["category"] == category:
            x_coords.append(comp_data["x"])
            y_coords.append(comp_data["y"])
            text_labels.append(comp_name)
            hover_text.append(f"{comp_name}<br>Category: {category}")
    
    if x_coords:  # Only add trace if there are components in this category
        fig.add_trace(go.Scatter(
            x=x_coords,
            y=y_coords,
            mode='markers+text',
            marker=dict(
                size=20,
                color=category_colors[category],
                line=dict(width=2, color='white')
            ),
            text=text_labels,
            textposition="middle center",
            textfont=dict(size=10, color='white'),
            name=category,
            hovertext=hover_text,
            hoverinfo='text'
        ))

# Update layout
fig.update_layout(
    title="Blitz Chat System Architecture",
    showlegend=True,
    legend=dict(
        orientation='h',
        yanchor='bottom',
        y=1.05,
        xanchor='center',
        x=0.5
    ),
    xaxis=dict(
        showgrid=False,
        zeroline=False,
        showticklabels=False,
        range=[0, 6]
    ),
    yaxis=dict(
        showgrid=False,
        zeroline=False,
        showticklabels=False,
        range=[-0.5, 3.5]
    ),
    plot_bgcolor='white',
    paper_bgcolor='white'
)

# Save the chart
fig.write_image("blitz_chat_architecture.png", width=800, height=600, scale=2)
fig.show()